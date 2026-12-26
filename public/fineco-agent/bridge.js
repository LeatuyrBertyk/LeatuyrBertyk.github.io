/**
 * FinEco Agent — GitHub Pages Static Host Backend Bridge
 *
 * Transparently routes root-relative `/api/...` and `/health` calls from the
 * static workbench bundle (`leatuyrbertyk.github.io/fineco-agent/`) to a remote
 * HTTPS FinEco-Agent FastAPI backend (Hugging Face Spaces, Render, VPS, or local).
 */
(function () {
  const STORAGE_KEY = "fineco_agent_backend_url_v1";

  function normalizeBackendUrl(raw) {
    const cleaned = String(raw || "").trim().replace(/\/+$/, "");
    if (!cleaned) return "";
    if (!/^https?:\/\//i.test(cleaned)) {
      return `https://${cleaned}`;
    }
    return cleaned;
  }

  function readInitialBackendUrl() {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromQuery = normalizeBackendUrl(params.get("backend"));
      if (fromQuery) {
        window.localStorage.setItem(STORAGE_KEY, fromQuery);
        return fromQuery;
      }
    } catch (_) {}

    try {
      const fromStorage = normalizeBackendUrl(window.localStorage.getItem(STORAGE_KEY));
      if (fromStorage) return fromStorage;
    } catch (_) {}

    return normalizeBackendUrl(window.__FINECO_DEFAULT_BACKEND_URL__ || "");
  }

  let activeBackendUrl = readInitialBackendUrl();

  function isApiPath(urlStr) {
    return (
      typeof urlStr === "string" &&
      (urlStr.startsWith("/api/") || urlStr === "/api" || urlStr === "/health" || urlStr.startsWith("/health?"))
    );
  }

  function resolveApiUrl(path) {
    if (!path || typeof path !== "string") return path;
    if (/^https?:\/\//i.test(path) || path.startsWith("data:") || path.startsWith("blob:")) {
      return path;
    }
    if (activeBackendUrl && isApiPath(path)) {
      return `${activeBackendUrl}${path}`;
    }
    return path;
  }

  window.__FINECO_STATIC_HOST__ = true;
  window.__FINECO_GET_API_BASE__ = function () {
    return activeBackendUrl;
  };
  window.__FINECO_IS_BACKEND_READY__ = function () {
    return Boolean(activeBackendUrl);
  };
  window.__FINECO_RESOLVE_API_URL__ = resolveApiUrl;
  window.__FINECO_SET_API_BASE__ = function (nextUrl, { modelConfig = null, notify = true } = {}) {
    const normalized = normalizeBackendUrl(nextUrl);
    activeBackendUrl = normalized;
    try {
      if (normalized) {
        window.localStorage.setItem(STORAGE_KEY, normalized);
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch (_) {}

    if (modelConfig && typeof modelConfig === "object") {
      window.__SCHOLAR_MODEL_CONFIG__ = Object.assign(
        {},
        window.__SCHOLAR_MODEL_CONFIG__ || {},
        modelConfig,
      );
    }

    if (notify && normalized) {
      window.dispatchEvent(
        new CustomEvent("fineco-backend-connected", {
          detail: { backendUrl: normalized },
        }),
      );
    }
    return normalized;
  };

  function notifyParentNeedsBackend(method) {
    // Only prompt parent when user triggers a write/interactive action (not passive background GETs)
    const upper = String(method || "GET").toUpperCase();
    if (upper !== "GET" && upper !== "HEAD") {
      try {
        if (window.parent && window.parent !== window) {
          window.parent.postMessage(
            { type: "fineco:need-backend" },
            window.location.origin,
          );
        }
      } catch (_) {}
    }
  }

  // Transparently route fetch("/api/...") and fetch("/health") to the remote backend
  const nativeFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    if (typeof input === "string" && isApiPath(input)) {
      if (!activeBackendUrl) {
        notifyParentNeedsBackend(init?.method || "GET");
        return Promise.resolve(
          new Response(
            JSON.stringify({
              detail: "Chưa kết nối backend server FinEco Agent.",
            }),
            {
              status: 503,
              headers: { "Content-Type": "application/json" },
            },
          ),
        );
      }
      return nativeFetch(resolveApiUrl(input), init);
    }

    if (input instanceof Request) {
      try {
        const parsed = new URL(input.url);
        if (parsed.origin === window.location.origin && isApiPath(parsed.pathname)) {
          if (!activeBackendUrl) {
            notifyParentNeedsBackend(init?.method || input.method || "GET");
            return Promise.resolve(
              new Response(
                JSON.stringify({
                  detail: "Chưa kết nối backend server FinEco Agent.",
                }),
                {
                  status: 503,
                  headers: { "Content-Type": "application/json" },
                },
              ),
            );
          }
          const target = `${activeBackendUrl}${parsed.pathname}${parsed.search}`;
          return nativeFetch(new Request(target, input), init);
        }
      } catch (_) {}
    }

    return nativeFetch(input, init);
  };

  // Transparently route EventSource("/api/...") to the remote backend
  if (typeof window.EventSource !== "undefined") {
    const NativeEventSource = window.EventSource;
    window.EventSource = function (url, eventSourceInitDict) {
      const targetUrl = typeof url === "string" ? resolveApiUrl(url) : url;
      return new NativeEventSource(targetUrl, eventSourceInitDict);
    };
    window.EventSource.prototype = NativeEventSource.prototype;
    window.EventSource.CONNECTING = NativeEventSource.CONNECTING;
    window.EventSource.OPEN = NativeEventSource.OPEN;
    window.EventSource.CLOSED = NativeEventSource.CLOSED;
  }

  // Accept backend connection updates from the parent portfolio host shell
  window.addEventListener("message", function (event) {
    if (event.origin !== window.location.origin) return;
    const msg = event.data;
    if (!msg || typeof msg !== "object") return;
    if (msg.type === "fineco:set-backend") {
      window.__FINECO_SET_API_BASE__(msg.backendUrl || "", {
        modelConfig: msg.modelConfig || null,
        notify: Boolean(msg.backendUrl),
      });
    }
  });
})();
