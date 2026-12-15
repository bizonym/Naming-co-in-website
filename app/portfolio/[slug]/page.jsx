import { notFound } from "next/navigation";
import { EndCTA, Label, metadataFor } from "../../../components/core";
import projects from "../../../content/projects.json";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }) {
  const { name, industry, slug, story, image } = await getProject(params);
  return metadataFor(
    `${name} – ${industry} Naming Project | Naming.co.in`,
    story.split(". ")[0].replace(/\.?$/, "."),
    `/portfolio/${slug}/`,
    image,
  );
}

export default async function ProjectPage({ params }) {
  const project = await getProject(params);
  const { name, sector, industry, image, story } = project;
  const index = projects.indexOf(project);
  const previous = projects.at(index - 1);
  const next = projects[(index + 1) % projects.length];
  return (
    <main id="main">
      <article className="wrap reader">
        <nav aria-label="Breadcrumb" className="crumb">
          <a className="text-link" href="/portfolio/">Portfolio</a> / {name}
        </nav>
        <div className="reader-top project-story">
          <div>
            <Label>{industry}</Label>
            <h1>{name}</h1>
            <p className="meta">{sector}</p>
            <p>{story}</p>
          </div>
          <img src={image} width="700" height="700" alt={`${name} brand identity`} fetchPriority="high" />
        </div>
      </article>
      <nav className="wrap project-nav" aria-label="Project navigation">
        <a rel="prev" href={`/portfolio/${previous.slug}/`}>
          <span>← Previous project</span>
          <strong>{previous.name}</strong>
        </a>
        <a rel="next" href={`/portfolio/${next.slug}/`}>
          <span>Next project →</span>
          <strong>{next.name}</strong>
        </a>
      </nav>
      <EndCTA />
    </main>
  );
}
