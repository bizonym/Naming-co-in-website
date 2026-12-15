// Optional static preview server. Production only needs the contents of out/.
import { createServer } from "node:http";
import { readFileSync, readdirSync } from "node:fs";
import { join, sep } from "node:path";
import { responseHeaders } from "./scripts/security.mjs";
const allowed = new Set(
  readdirSync("out", { recursive: true })
    .filter((file) => /\.(?:html|css|js|webp|ico|png|txt|woff2|xml)$/.test(file))
    .map((file) => file.split(sep).join("/")),
);
const mime = {
  html: "text/html; charset=utf-8",
  css: "text/css; charset=utf-8",
  js: "text/javascript; charset=utf-8",
  png: "image/png",
  ico: "image/x-icon",
  webp: "image/webp",
  txt: "text/plain; charset=utf-8",
  xml: "application/xml",
  woff2: "font/woff2",
};
const host = process.env.HOST || "127.0.0.1",
  port = Number(process.env.PORT || 3000);
createServer((req, res) => {
  for (const [key, value] of Object.entries(responseHeaders))
    res.setHeader(key, value);
  if (!["GET", "HEAD"].includes(req.method)) {
    res.writeHead(405, { Allow: "GET, HEAD" });
    res.end();
    return;
  }
  if (!/^\/(?![\\/])/.test(req.url)) {
    res.writeHead(400);
    res.end();
    return;
  }
  const url = new URL(req.url, "http://localhost");
  const path = url.pathname.slice(1);
  if (allowed.has(path + "/index.html")) {
    res.writeHead(301, { Location: "/" + path + "/" + url.search });
    res.end();
    return;
  }
  let file = path.endsWith("/") || !path ? path + "index.html" : path;
  if (!allowed.has(file)) {
    res.statusCode = 404;
    file = "404.html";
  }
  const body = readFileSync(join("out", file));
  res.setHeader("Content-Type", mime[file.split(".").pop()]);
  res.setHeader("Content-Length", body.length);
  res.setHeader(
    "Cache-Control",
    file.startsWith("assets/")
      ? "public, max-age=31536000, immutable"
      : "no-cache",
  );
  res.end(req.method === "HEAD" ? undefined : body);
}).listen(port, host, () =>
  console.log("Preview at http://" + host + ":" + port),
);
