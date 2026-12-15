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
import { join, sep } from "node:path";
import { responseHeaders, contentPolicy } from "./security.mjs";
const out = "out",
  read = (p) => readFileSync(p, "utf8");
if (!existsSync("out/index.html"))
  throw Error("Build the Next.js export first.");
const origin = new URL(
  read("out/index.html").match(/<link rel="canonical" href="([^"]+)"/)[1],
).origin;
const sri = (p) =>
  "sha384-" + createHash("sha384").update(readFileSync(p)).digest("base64");
const scriptHash = sri("out/site.js");
const policy = contentPolicy.replace("; frame-ancestors 'none'", "");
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
    .replace("</body>", `<script defer src="/site.js" integrity="${scriptHash}"></script></body>`)
    .replace(/<link [^>]*as="script"[^>]*>/g, "")
    .replace(
      /<link rel="preload" as="font" href="\/fonts\/dm-sans.woff2"[^>]*>/g,
      "",
    )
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
  if (file !== "404.html")
    pages.push(origin + "/" + file.replace(/index\.html$/, ""));
}
rmSync("out/_next", { force: true, recursive: true });
const write = (name, text) => writeFileSync(join(out, name), text);
write(
  "sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages
      .sort()
      .map((url) => "  <url><loc>" + url + "</loc></url>")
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
    "\n/assets/*\n  ! Cache-Control\n  Cache-Control: public, max-age=31536000, immutable\n",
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
