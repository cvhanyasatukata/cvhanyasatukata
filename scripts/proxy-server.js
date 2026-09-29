// Simple HTTP proxy server - forwards port 80 to Vite dev server (32121)
const http = require("http");
const httpProxy = require("http-proxy");

const proxy = httpProxy.createProxyServer({
  target: "http://localhost:32121",
  changeOrigin: true,
  ws: true,
  secure: false,
});

proxy.on("error", (err, req, res) => {
  console.error("[proxy] Error:", err.message);
  if (res.writeHead) {
    res.writeHead(502, { "Content-Type": "text/plain" });
    res.end("Proxy server error");
  }
});

const server = http.createServer((req, res) => {
  proxy.web(req, res);
});

server.on("upgrade", (req, socket, head) => {
  proxy.ws(req, socket, head);
});

const PORT = 80;
server.listen(PORT, "0.0.0.0", () => {
  console.log(`[proxy] Proxy server running on http://cvhanyasatukata:${PORT}/`);
  console.log(`[proxy] Forwarding to http://localhost:32121/`);
});