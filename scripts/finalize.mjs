// Next.js renders every route. The production host only needs ordinary HTML,
// the CSS bundle and one small enhancement script. Navigation uses real links.
import {
  readFileSync,
  writeFileSync,
  rmSync,
  readdirSync,
  existsSync,
  mkdirSync,
  copyFileSync,
} from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { join, sep } from "node:path";
import { responseHeaders, contentPolicy, crm } from "./security.mjs";
const out = "out",
  read = (p) => readFileSync(p, "utf8");
if (!existsSync("out/index.html"))
  throw Error("Build the Next.js export first.");
// Never ship a form that cannot reach the CRM, or a Turnstile secret by mistake.
const endpoint = URL.parse(crm.endpoint);
if (
  !endpoint ||
  endpoint.protocol !== "https:" ||
  endpoint.username ||
  endpoint.password ||
  endpoint.search ||
  endpoint.hash ||
  !endpoint.pathname.endsWith("/v1/leads")
)
  throw Error("content/crm.json: endpoint must be the HTTPS lead API ending /v1/leads.");
if (!/^(0x4[A-Za-z0-9_-]{21}|[123]x00000000000000000000A[A-Z]?)$/.test(crm.turnstileSiteKey))
  throw Error("content/crm.json: turnstileSiteKey does not look like a Turnstile site key.");
const origin = new URL(
  read("out/index.html").match(/<link rel="canonical" href="([^"]+)"/)[1],
).origin;
const sri = (p) =>
  "sha384-" + createHash("sha384").update(readFileSync(p)).digest("base64");
// Fingerprint the enhancement script so it can be cached for a year like the CSS.
const script = readFileSync("out/site.js");
const scriptPath =
  "/assets/site." +
  createHash("sha256").update(script).digest("hex").slice(0, 16) +
  ".js";
mkdirSync("out/assets", { recursive: true });
writeFileSync(join(out, scriptPath), script);
rmSync("out/site.js");
const scriptHash = sri(join(out, scriptPath));
const policy = contentPolicy.replace("; frame-ancestors 'none'", "");
// Sitemap <lastmod>: the last commit date of each page's content source.
// Omitted when git history is missing or shallow, rather than guessed.
const changed = new Map();
try {
  const git = (...args) =>
    execFileSync("git", args, { encoding: "utf8", maxBuffer: 64 << 20 });
  if (git("rev-parse", "--is-shallow-repository").trim() === "false") {
    let date;
    for (const line of git("log", "--format=%x00%cs", "--name-only", "--", "app", "content").split("\n")) {
      if (line.startsWith("\0")) date = line.slice(1);
      else if (line && !changed.has(line)) changed.set(line, date);
    }
  }
} catch {}
const sources = (route) => {
  if (route === "")
    return ["app/page.jsx", "content/site.js", "content/services.json", "content/faqs.json", "content/reviews.json", "content/projects.json", "content/guides.json"];
  const [section, slug] = route.split("/");
  if (section === "naming-insights")
    return slug
      ? ["content/articles/" + slug + ".json"]
      : ["app/naming-insights/page.jsx", "content/guides.json"];
  if (section === "portfolio")
    return slug
      ? ["content/projects.json"]
      : ["app/portfolio/page.jsx", "content/projects.json"];
  if (section === "testimonials")
    return ["app/testimonials/page.jsx", "content/reviews.json"];
  return [];
};
const lastmod = (route) =>
  sources(route).map((f) => changed.get(f)).filter(Boolean).sort().at(-1);
const pages = [];
for (const folder of ["_not-found", "404"])
  rmSync(join(out, folder), { recursive: true, force: true });
for (const relativePath of readdirSync(out, { recursive: true })) {
  const file = relativePath.split(sep).join("/");
  const path = join(out, file);
  if (file.startsWith("_next/")) continue;
  if (
    (file.endsWith(".txt") && /(^|\/)(__next\.|index\.txt$)/.test(file)) ||
    file.endsWith(".rsc")
  ) {
    rmSync(path, { force: true });
    continue;
  }
  if (!file.endsWith(".html")) continue;
  let html = read(path)
    .replace(/<script\b([^>]*)>[\s\S]*?<\/script>/gi, (tag, attrs) => {
      if (attrs.includes('type="application/ld+json"')) return tag;
      return "";
    })
    // Exported pages run without React, so load the enhancements directly.
    .replace("</body>", `<script defer src="${scriptPath}" integrity="${scriptHash}"></script></body>`)
    .replace(/<link [^>]*as="script"[^>]*>/g, "")
    .replace(
      /<link rel="stylesheet" href="\/_next\/static\/css\/([a-zA-Z0-9.-]+)"[^>]*>/g,
      (_, file) => {
        const to = join(out, "assets", file);
        mkdirSync("out/assets", { recursive: true });
        copyFileSync(join(out, "_next/static/css", file), to);
        return (
          '<link rel="stylesheet" href="/assets/' +
          file +
          '" integrity="' +
          sri(to) +
          '"/>'
        );
      },
    )
    .replace(/<!--\/?\$-->|<!-- -->/g, "")
    .replace(
      "<head>",
      '<head><meta http-equiv="Content-Security-Policy" content="' +
        policy +
        '"><meta name="referrer" content="strict-origin-when-cross-origin">',
    );
  if (
    html.includes("/_next/") ||
    !html.includes(scriptHash) ||
    !html.includes('rel="stylesheet"')
  )
    throw Error("Review the exported markup: " + file);
  writeFileSync(path, html);
  if (file !== "404.html") pages.push(file.replace(/\/?index\.html$/, ""));
}
rmSync("out/_next", { force: true, recursive: true });
const write = (name, text) => writeFileSync(join(out, name), text);
write(
  "sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages
      .sort()
      .map((route) => {
        const date = lastmod(route);
        const loc = origin + "/" + (route ? route + "/" : "");
        return (
          "  <url><loc>" + loc + "</loc>" +
          (date ? "<lastmod>" + date + "</lastmod>" : "") +
          "</url>"
        );
      })
      .join("\n") +
    "\n</urlset>\n",
);
write(
  "robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n",
);
const headers = Object.entries(responseHeaders);
write(
  "_headers",
  "/*\n  Cache-Control: no-cache\n" +
    headers.map(([n, v]) => "  " + n + ": " + v).join("\n") +
    "\n/assets/*\n  ! Cache-Control\n  Cache-Control: public, max-age=31536000, immutable\n" +
    // Images and the font keep stable names, so cache them for days, not forever.
    [
      ["/fonts/*", 2592000],
      ...["/images/*", "/work/*", "/guides/*", "/logo.webp", "/favicon.ico", "/icon.png", "/apple-touch-icon.png"].map((p) => [p, 604800]),
    ]
      .map(
        ([path, age]) =>
          path +
          "\n  ! Cache-Control\n  Cache-Control: public, max-age=" +
          age +
          ", stale-while-revalidate=86400\n",
      )
      .join(""),
);
write(
  ".htaccess",
  "DirectoryIndex index.html\nErrorDocument 404 /404.html\n<IfModule mod_headers.c>\n" +
    headers
      .map(([n, v]) => "  Header always set " + n + ' "' + v + '"')
      .join("\n") +
    '\n</IfModule>\n<IfModule mod_expires.c>\n  ExpiresActive On\n  ExpiresByType image/webp "access plus 7 days"\n  ExpiresByType font/woff2 "access plus 30 days"\n</IfModule>\n',
);
mkdirSync("deploy", { recursive: true });
writeFileSync(
  "deploy/nginx.conf",
  "# Place these directives inside the HTTPS server block. Adjust the path.\nroot /var/www/naming.co.in;\nindex index.html;\nserver_tokens off;\nautoindex off;\ngzip on;\ngzip_types text/css text/plain application/javascript application/xml;\n" +
    headers
      .map(([n, v]) => "add_header " + n + ' "' + v + '" always;')
      .join("\n") +
    "\nlocation ~ /\\. { return 404; }\nlocation = /_headers { return 404; }\nlocation / { try_files $uri $uri/ =404; }\nlocation /assets/ { expires 1y; }\nlocation ~* \\.(webp|ico|png|woff2)$ { expires 7d; }\nerror_page 404 /404.html;\n",
);
write(".assetsignore", ".htaccess\n");
console.log(
  "Prepared " + pages.length + " public pages and a custom error page.",
);
