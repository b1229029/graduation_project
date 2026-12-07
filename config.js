/**
 * config.js
 *
 * 前端連線設定。所有頁面都要最先載入本檔，再從 window.APP_CONFIG 讀取：
 * - API_BASE_URL：FastAPI REST API 根網址。
 * - WS_URL：listener.py 的 WebSocket 網址。
 *
 * 1. 透過 Cloudflare Tunnel 以 https://app.<網域> 開啟時：
 *    API 連 https://api.<網域>，WebSocket 連 wss://ws.<網域>（不帶 port）。
 *    子網域名稱必須是 app / api / ws，對應 deploy/cloudflared-config.example.yml。
 * 2. 其他情況（本機或區網的 http 網址）：沿用目前網址的主機名稱，
 *    API 連 :8000、WebSocket 連 :8765；直接用 file:// 開檔時連 127.0.0.1。
 *    區網內其他裝置要連線時，uvicorn 需以 --host 0.0.0.0 啟動。
 */
(function () {
    const PUBLIC_APP_PREFIX = "app.";
    const { protocol, hostname } = window.location;

    if (protocol === "https:" && hostname.startsWith(PUBLIC_APP_PREFIX)) {
        const rootDomain = hostname.slice(PUBLIC_APP_PREFIX.length);
        window.APP_CONFIG = {
            API_BASE_URL: `https://api.${rootDomain}`,
            WS_URL: `wss://ws.${rootDomain}`,
        };
    } else {
        const host = hostname || "127.0.0.1";
        window.APP_CONFIG = {
            API_BASE_URL: `http://${host}:8000`,
            WS_URL: `ws://${host}:8765`,
        };
    }
})();
