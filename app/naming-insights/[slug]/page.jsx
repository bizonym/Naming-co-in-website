import { validateBody } from "../../../scripts/content-policy.mjs";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { notFound } from "next/navigation";
import { site } from "../../../content/site";
import {
  metadataFor,
  ArticleCard,
  EndCTA,
  Data,
} from "../../../components/core";
import guides from "../../../content/guides.json";
export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}
const find = (slug) => guides.find((g) => g.slug === slug);
const url = (slug) => "/naming-insights/" + slug + "/";
export async function generateMetadata({ params }) {
  const guide = find((await params).slug);
  if (!guide) notFound();
  return metadataFor(
    guide.title,
    guide.description,
    url(guide.slug),
    guide.image,
    "article",
  );
}
export default async function Guide({ params }) {
  const entry = find((await params).slug);
  if (!entry) notFound();
  const doc = JSON.parse(
    readFileSync(
      join(process.cwd(), "content", "articles", entry.slug + ".json"),
      "utf8",
    ),
  );
  return (
    <main id="main">
      <Data
        value={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: entry.headline,
          description: entry.description,
          image: site.url + entry.image,
          mainEntityOfPage: site.url + url(entry.slug),
          author: {
            "@type": "Organization",
            name: "Naming.co.in",
            url: site.url,
          },
        }}
      />
      <article className="wrap reader">
        <div className="crumb">
          <a href="/naming-insights/">Naming Insights</a> / {entry.category}
        </div>
        <div className="reader-top">
          <div>
            <h1>{entry.headline}</h1>
            <div className="meta">
              Naming.co.in <i />
              {entry.minutes}
            </div>
          </div>
          <img
            width="400"
            height="400"
            src={entry.image}
            alt={entry.alt}
            fetchPriority="high"
          />
        </div>
        <div className="reader-grid">
          <details className="contents" open>
            <summary>In this guide</summary>
            <nav aria-label="Article contents">
              {doc.sections.map((s, i) => (
                <a key={i} href={"#section-" + (i + 1)}>
                  {s}
                </a>
              ))}
            </nav>
          </details>
          <div className="reading">
            <div className="quick">
              <strong>The short answer</strong>
              <p>{doc.intro}</p>
            </div>
            {/* Local, allowlisted editorial HTML. The build check rejects scripts and unknown attributes. */}
            <div dangerouslySetInnerHTML={{ __html: validateBody(doc.body) }} />
          </div>
        </div>
      </article>
      <section className="wrap related">
        <div className="section-head">
          <h2>Keep reading.</h2>
          <a href="/naming-insights/" className="btn line">
            All insights
          </a>
        </div>
        <div className="guides">
          {doc.related
            .map(find)
            .filter(Boolean)
            .slice(0, 3)
            .map((g) => (
              <ArticleCard key={g.slug} item={g} />
            ))}
        </div>
      </section>
      <EndCTA />
    </main>
  );
}
