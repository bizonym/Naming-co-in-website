import {
  metadataFor,
  Work,
  Filters,
  Label,
  EndCTA,
} from "../../components/core";
import projects from "../../content/projects.json";
export const metadata = metadataFor(
  "Brand Naming Portfolio – 25 Projects | Naming.co.in",
  "Explore 25 brand and company naming projects across food, hospitality, technology, retail and more. Open any project to read the story behind its name.",
  "/portfolio/",
);
export default function Portfolio() {
  return (
    <main id="main">
      <div className="wrap listing">
        <Label>Portfolio</Label>
        <h1>
          The stories behind <em>our names.</em>
        </h1>
        <p>
          Explore 25 of the 5,000+ names we’ve created. Select a project to see
          how its name came together.
        </p>
        <Filters items={projects} noun="projects" />
        <Work items={projects} eager={3} />
      </div>
      <EndCTA />
    </main>
  );
}
