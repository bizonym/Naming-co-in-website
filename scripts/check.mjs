import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, sep } from "node:path";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
const load = (f) => readFileSync(f, "utf8");
const guides = JSON.parse(load("content/guides.json"));
const projects = JSON.parse(load("content/projects.json"));
const pages = readdirSync("out", { recursive: true }).filter((f) =>
  f.endsWith(".html"),
);
const titles = new Set(),
  descriptions = new Set(),
  routes = new Set();
const sitemap = load("out/sitemap.xml");
const manifest = new Map(pages.map((f) => [f.split(sep).join("/"), load(join("out", f))]));
let links = 0;
for (const [index, { slug }] of projects.entries()) {
  assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  const detail = manifest.get(`portfolio/${slug}/index.html`);
  assert(detail, slug);
  const previous = projects.at(index - 1).slug;
  const next = projects[(index + 1) % projects.length].slug;
  assert(detail.includes(`rel="prev" href="/portfolio/${previous}/"`), slug);
  assert(detail.includes(`rel="next" href="/portfolio/${next}/"`), slug);
  assert(manifest.get("portfolio/index.html").includes(`href="/portfolio/${slug}/"`), slug);
}
for (const g of guides) {
  const article = JSON.parse(load("content/articles/" + g.slug + ".json"));
  const tags = article.body.match(/<[^>]+>/g) ?? [];
  for (const t of tags)
    assert(
      /^<\/?(?:div|section|p|ul|li|table|thead|tbody|tr|th|td|h3|h2(?: id="section-\d+")?)>$/.test(
        t,
      ),
      "Review unsafe article markup " + g.slug + " " + t,
    );
  assert(!!manifest.get("naming-insights/" + g.slug + "/index.html"), g.slug);
  assert(
    article.related.every((s) => guides.some((g) => g.slug === s)),
    g.slug,
  );
}
for (const [path, html] of manifest) {
  const here =
    path === "404.html" ? "/404.html" : "/" + path.replace(/index\.html$/, "");
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const desc = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert(title && !titles.has(title), "Title " + path);
  titles.add(title);
  assert(desc && !descriptions.has(desc), "Description " + path);
  descriptions.add(desc);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, path);
  if (path !== "404.html") {
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert(
      canonical &&
        new URL(canonical).pathname === here &&
        sitemap.includes("<loc>" + canonical + "</loc>"),
      path,
    );
    assert(!routes.has(canonical));
    routes.add(canonical);
    assert(
      html.includes('property="og:image"') &&
        html.includes('name="twitter:card"'),
    );
  }
  assert(
    html.includes("Content-Security-Policy") &&
      !html.includes("unsafe-inline") &&
      !html.includes("unsafe-eval"),
  );
  assert(
    !/<(?:iframe|embed|object|base)\b|\son\w+=["']|src=["']https?:/i.test(html),
    "Unexpected remote or executable markup in " + path,
  );
  for (const [, att, body] of html.matchAll(
    /<script([^>]*)>([\s\S]*?)<\/script>/g,
  )) {
    if (att.includes("application/ld+json")) JSON.parse(body);
    else assert(/src="\/assets\/site\.[0-9a-f]{16}\.js"/.test(att) && !body);
  }
  for (const [tag] of html.matchAll(
    /<(?:link|script)[^>]*integrity="[^"]+"[^>]*>/g,
  )) {
    const file = tag.match(/(?:src|href)="([^"]+)"/)[1];
    assert(
      tag.includes(
        "sha384-" +
          createHash("sha384")
            .update(readFileSync("out" + file))
            .digest("base64"),
      ),
      file,
    );
  }
  for (const [, ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (!ref.startsWith("/") && !ref.startsWith("#")) continue;
    const target = new URL(ref, "https://naming.co.in" + here);
    const f =
      target.pathname.slice(1) +
      (target.pathname.endsWith("/") ? "index.html" : "");
    assert(existsSync(join("out", f)), path + " -> " + ref);
    if (target.hash)
      assert(
        manifest.get(f)?.includes('id="' + target.hash.slice(1) + '"'),
        path + " -> " + ref,
      );
    links++;
  }
}
assert.equal(routes.size, guides.length + projects.length + 4);
assert.equal(routes.size, (sitemap.match(/<loc>/g) || []).length);
assert(!manifest.get("index.html").includes("Shivangi"));
console.log(
  "Verified",
  routes.size,
  "canonical page URLs plus 404, unique titles and descriptions,",
  links,
  "local links/assets and all article bodies.",
);
