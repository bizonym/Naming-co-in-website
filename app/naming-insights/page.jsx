import {
  metadataFor,
  Label,
  Filters,
  ArticleCard,
  EndCTA,
} from "../../components/core";
import guides from "../../content/guides.json";
export const metadata = metadataFor(
  "Naming Insights – 100 Practical Brand Guides | Naming.co.in",
  "Search 100 practical guides on brand naming in India, from creative briefs and agency fees to trademark checks, domain names, language and rebranding.",
  "/naming-insights/",
  "/guides/001.webp",
);
export default function Library() {
  return (
    <main id="main">
      <div className="wrap listing">
        <Label>Naming Insights</Label>
        <h1>
          Good names begin with <em>better questions.</em>
        </h1>
        <p>
          100 guides for founders and teams choosing a company, product or brand
          name.
        </p>
        <Filters items={guides} noun="articles" />
        <div className="guides">
          {guides.map((a, i) => (
            <ArticleCard key={a.slug} item={a} eager={i < 3} />
          ))}
        </div>
      </div>
      <EndCTA />
    </main>
  );
}
