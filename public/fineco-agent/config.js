/**
 * Default cloud backend URL for the FinEco Agent workbench hosted on GitHub Pages.
 *
 * After deploying FinEco-Agent's Docker backend to Hugging Face Spaces or Render:
 *   1. Paste your HTTPS backend URL below (no trailing slash), e.g.:
 *        window.__FINECO_DEFAULT_BACKEND_URL__ = "https://leatuyrbertyk-fineco-agent.hf.space";
 *      or:
 *        window.__FINECO_DEFAULT_BACKEND_URL__ = "https://fineco-agent-backend.onrender.com";
 *   2. Push to `main` so GitHub Pages redeploys automatically.
 *
 * Visitors can also connect or override any backend URL from the top Backend pill
 * (persisted in localStorage) or via `?backend=https://...` query parameter.
 */
window.__FINECO_DEFAULT_BACKEND_URL__ = "";
