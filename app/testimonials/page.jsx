import reviews from "../../content/reviews.json";
import { metadataFor, Label, EndCTA } from "../../components/core";
export const metadata = metadataFor(
  "Client Testimonials – Brand Naming in India | Naming.co.in",
  "Read five client accounts of naming consumer, wellness, manufacturing and clothing brands, from finding the right meaning to screening a shortlist.",
  "/testimonials/",
  "/images/morbagh-1200.webp",
);
export default function Testimonials() {
  return (
    <main id="main">
      <div className="wrap listing">
        <Label>Testimonials</Label>
        <h1>
          In our <em>clients’ words.</em>
        </h1>
        <p>
          Five founders and business owners on choosing a name with our team.
        </p>
        <div className="review-grid">
          {reviews.map(({ quote, name, role, image }) => (
            <figure key={name}>
              <div className="quotes" aria-hidden="true">
                “
              </div>
              <blockquote>{quote}</blockquote>
              <figcaption>
                <img src={image} width="60" height="60" loading="lazy" alt="" />
                <div>
                  <b>{name}</b>
                  <span>{role}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <EndCTA />
    </main>
  );
}
