/**
 * FinEco Agent — GitHub Pages Static Host Backend & Owner Auth Bridge
 *
 * Routes `/api/...` and `/health` calls from the static workbench bundle
 * (`leatuyrbertyk.github.io/fineco-agent/`) to the remote HTTPS FastAPI backend,
 * forwarding the owner's `APP_ACCESS_KEY` via `Authorization: Bearer ...` (fetch)
 * and `?access_key=...` (SSE EventSource, SVG previews, assets, exports).
 */
(function () {
  const URL_STORAGE_KEY = "fineco_agent_backend_url_v1";
  const AUTH_STORAGE_KEY = "fineco_agent_owner_key_v1";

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
        window.localStorage.setItem(URL_STORAGE_KEY, fromQuery);
        return fromQuery;
      }
    } catch (_) {}

    try {
      const fromStorage = normalizeBackendUrl(window.localStorage.getItem(URL_STORAGE_KEY));
      if (fromStorage) return fromStorage;
    } catch (_) {}

    return normalizeBackendUrl(window.__FINECO_DEFAULT_BACKEND_URL__ || "");
  }

  function readInitialAccessKey() {
    try {
      return String(window.localStorage.getItem(AUTH_STORAGE_KEY) || "").trim();
    } catch (_) {
      return "";
    }
  }

  let activeBackendUrl = readInitialBackendUrl();
  let activeAccessKey = readInitialAccessKey();
  // Wait for parent shell's /health + /api/auth/verify handshake before firing initial API bursts
  let backendVerifiedReady = false;

  function isApiPath(urlStr) {
    return (
      typeof urlStr === "string" &&
      (urlStr.startsWith("/api/") || urlStr === "/api" || urlStr === "/health" || urlStr.startsWith("/health?"))
    );
  }

  function appendAccessKeyQuery(fullUrl) {
    if (!activeAccessKey || !fullUrl.includes("/api/")) return fullUrl;
    if (/[?&]access_key=/.test(fullUrl)) return fullUrl;
    const sep = fullUrl.includes("?") ? "&" : "?";
    return `${fullUrl}${sep}access_key=${encodeURIComponent(activeAccessKey)}`;
  }

  function resolveApiUrl(path, { includeAccessKeyQuery = true } = {}) {
    if (!path || typeof path !== "string") return path;
    if (/^https?:\/\//i.test(path) || path.startsWith("data:") || path.startsWith("blob:")) {
      return path;
    }
    if (activeBackendUrl && isApiPath(path)) {
      const combined = `${activeBackendUrl}${path}`;
      return includeAccessKeyQuery ? appendAccessKeyQuery(combined) : combined;
    }
    return path;
  }

  function notifyAuthRequired(type) {
    const eventName =
      type === "fineco:need-backend"
        ? "fineco-owner-need-backend"
        : "fineco-owner-need-auth";
    try {
      window.dispatchEvent(new CustomEvent(eventName));
    } catch (_) {}
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type }, window.location.origin);
      }
    } catch (_) {}
  }

  const nativeFetch = window.fetch.bind(window);

  window.__FINECO_STATIC_HOST__ = true;
  window.__FINECO_NATIVE_FETCH__ = nativeFetch;
  window.__FINECO_GET_DEFAULT_BACKEND_URL__ = function () {
    return normalizeBackendUrl(window.__FINECO_DEFAULT_BACKEND_URL__ || "");
  };
  window.__FINECO_GET_API_BASE__ = function () {
    return activeBackendUrl;
  };
  window.__FINECO_GET_ACCESS_KEY__ = function () {
    return activeAccessKey;
  };
  window.__FINECO_IS_BACKEND_READY__ = function () {
    return Boolean(activeBackendUrl && backendVerifiedReady);
  };
  window.__FINECO_RESOLVE_API_URL__ = function (path) {
    return resolveApiUrl(path, { includeAccessKeyQuery: true });
  };
  window.__FINECO_SET_API_BASE__ = function (
    nextUrl,
    { accessKey = undefined, modelConfig = null, ready = false, notify = true } = {},
  ) {
    const normalized = normalizeBackendUrl(nextUrl);
    activeBackendUrl = normalized;
    if (accessKey !== undefined) {
      activeAccessKey = String(accessKey || "").trim();
    }
    backendVerifiedReady = Boolean(normalized && ready);

    try {
      if (normalized) {
        window.localStorage.setItem(URL_STORAGE_KEY, normalized);
      } else {
        window.localStorage.removeItem(URL_STORAGE_KEY);
      }
      if (accessKey !== undefined) {
        if (activeAccessKey) {
          window.localStorage.setItem(AUTH_STORAGE_KEY, activeAccessKey);
        } else {
          window.localStorage.removeItem(AUTH_STORAGE_KEY);
        }
      }
    } catch (_) {}

    if (modelConfig && typeof modelConfig === "object") {
      window.__SCHOLAR_MODEL_CONFIG__ = Object.assign(
        {},
        window.__SCHOLAR_MODEL_CONFIG__ || {},
        modelConfig,
      );
    }

    if (notify && backendVerifiedReady) {
      window.dispatchEvent(
        new CustomEvent("fineco-backend-connected", {
          detail: { backendUrl: normalized },
        }),
      );
    }
    return normalized;
  };

  function withAuthHeaders(init) {
    const nextInit = Object.assign({}, init || {});
    if (activeAccessKey) {
      const headers = new Headers(nextInit.headers || {});
      if (!headers.has("Authorization")) {
        headers.set("Authorization", `Bearer ${activeAccessKey}`);
      }
      nextInit.headers = headers;
    }
    return nextInit;
  }

  // Transparently route fetch("/api/...") and fetch("/health") to the remote backend
  window.fetch = function (input, init) {
    let targetPath = null;
    let isRequestObj = false;

    if (typeof input === "string" && isApiPath(input)) {
      targetPath = input;
    } else if (input instanceof Request) {
      try {
        const parsed = new URL(input.url);
        if (parsed.origin === window.location.origin && isApiPath(parsed.pathname)) {
          targetPath = `${parsed.pathname}${parsed.search}`;
          isRequestObj = true;
        }
      } catch (_) {}
    }

    if (targetPath === null) {
      return nativeFetch(input, init);
    }

    const method = String(
      (init && init.method) || (isRequestObj ? input.method : "GET") || "GET",
    ).toUpperCase();

    if (!activeBackendUrl || !backendVerifiedReady) {
      if (method !== "GET" && method !== "HEAD") {
        notifyAuthRequired(activeBackendUrl ? "fineco:need-auth" : "fineco:need-backend");
      }
      return Promise.resolve(
        new Response(
          JSON.stringify({
            detail: activeBackendUrl
              ? "Guest mode — sign in as Owner to unlock private AI & database."
              : "FinEco Agent backend server is not connected.",
          }),
          {
            status: activeBackendUrl ? 401 : 503,
            headers: { "Content-Type": "application/json" },
          },
        ),
      );
    }

    const targetUrl = resolveApiUrl(targetPath, { includeAccessKeyQuery: false });
    const reqPromise = isRequestObj
      ? nativeFetch(new Request(targetUrl, input), withAuthHeaders(init))
      : nativeFetch(targetUrl, withAuthHeaders(init));

    return reqPromise.then((res) => {
      if (res.status === 401 && targetPath.startsWith("/api/")) {
        backendVerifiedReady = false;
        notifyAuthRequired("fineco:need-auth");
      }
      return res;
    });
  };

  // Transparently route EventSource("/api/...") with `?access_key=...`
  if (typeof window.EventSource !== "undefined") {
    const NativeEventSource = window.EventSource;
    window.EventSource = function (url, eventSourceInitDict) {
      const targetUrl =
        typeof url === "string"
          ? resolveApiUrl(url, { includeAccessKeyQuery: true })
          : url;
      return new NativeEventSource(targetUrl, eventSourceInitDict);
    };
    window.EventSource.prototype = NativeEventSource.prototype;
    window.EventSource.CONNECTING = NativeEventSource.CONNECTING;
    window.EventSource.OPEN = NativeEventSource.OPEN;
    window.EventSource.CLOSED = NativeEventSource.CLOSED;
  }

  // Accept backend + auth state updates from the parent portfolio host shell
  window.addEventListener("message", function (event) {
    if (event.origin !== window.location.origin) return;
    const msg = event.data;
    if (!msg || typeof msg !== "object") return;
    if (msg.type === "fineco:set-backend") {
      window.__FINECO_SET_API_BASE__(msg.backendUrl || "", {
        accessKey: msg.accessKey,
        modelConfig: msg.modelConfig || null,
        ready: Boolean(msg.ready),
        notify: Boolean(msg.ready),
      });
    } else if (msg.type === "fineco:logout") {
      window.__FINECO_SET_API_BASE__(activeBackendUrl, {
        accessKey: "",
        ready: false,
        notify: false,
      });
      window.location.reload();
    }
  });
})();
