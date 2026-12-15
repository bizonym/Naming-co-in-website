import { site, featured, processSteps } from "../content/site";
import {
  Label,
  metadataFor,
  Data,
  ControlPair,
  Work,
  Icon,
  ArticleCard,
} from "../components/core";
import projects from "../content/projects.json";
import guides from "../content/guides.json";
import services from "../content/services.json";
import reviews from "../content/reviews.json";
import faqs from "../content/faqs.json";

export const metadata = metadataFor(
  "Business, Brand & Product Naming Agency in India | Naming.co.in",
  "Explore 25 projects from an Indian agency that has named 5,000+ brands since 2013. Naming with trademark, company and domain checks starts at ₹1 lakh.",
);
const stats = [
  ["5,000", "+", "Brands named"],
  ["13", "+", "Years of experience"],
  ["100", "+", "Industry categories"],
  ["4.9", "/5", "350+ client reviews"],
];
const deliverables = [
  "10 original names with meanings and brand stories",
  "Two feedback rounds with 3 new options each",
  "Company name and trademark screening",
  "Exact-match .com availability checks",
  "Sample logos and real-world mockups",
  "4 logo options and 10 taglines for the chosen name",
];
function Hero() {
  return (
    <>
      <section className="wrap hero" id="home">
        <div className="intro">
          <Label>India’s naming agency since 2013</Label>
          <h1>
            We name
            <br />
            brands that
            <br />
            <em>stand out.</em>
          </h1>
          <p>
            We create distinctive names for businesses, brands and products,
            with trademark, domain and company name checks built in.
          </p>
          <div className="actions">
            <a className="btn accent" href="#contact">
              Start a project
            </a>
            <a className="btn line" href="/portfolio/">
              <Icon id="tiles" size={18} />
              View portfolio
            </a>
          </div>
        </div>
        <div
          className="showcase"
          role="region"
          aria-roledescription="carousel"
          aria-label="Selected naming work"
          data-carousel=""
        >
          <div aria-live="polite" aria-atomic="true">
            {featured.map(([key, name, type, alt], i) => (
              <figure key={key} data-slide="" hidden={i !== 0}>
                <img
                  src={"/images/" + key + "-640.webp"}
                  srcSet={
                    "/images/" +
                    key +
                    "-640.webp 640w, /images/" +
                    key +
                    "-1200.webp 1200w"
                  }
                  sizes="(max-width: 800px) 92vw, (max-width: 1500px) 44vw, 660px"
                  width="1200"
                  height="1200"
                  alt={alt}
                  fetchPriority={i ? "low" : "high"}
                  loading={i ? "lazy" : "eager"}
                />
                <figcaption>
                  <strong>{name}</strong>
                  <span>{type} · Packaging concept</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <ControlPair label="project" />
        </div>
      </section>
      <div className="wrap numbers">
        {stats.map(([number, unit, title]) => (
          <div key={title}>
            <strong>
              {number}
              <span>{unit}</span>
            </strong>
            <span>{title}</span>
          </div>
        ))}
      </div>
    </>
  );
}
function About() {
  return (
    <section className="wrap block about" id="about" data-reveal="">
      <div>
        <Label>About Naming.co.in</Label>
        <h2>
          A name should still feel right <em>20 years later.</em>
        </h2>
      </div>
      <div className="prose">
        <p>
          Since 2013, our Delhi NCR studio has worked with founders, growing
          companies and established businesses across India and overseas. We
          start by asking how your customers will use the name, from a first
          introduction to a repeat order.
        </p>
        <p>
          Our craft is rooted in <b>onomastics</b>, the study of names. We draw
          on Sanskrit, Hindi, English, Greek and Latin, and coin new words when
          an existing one doesn’t fit. Our team creates each name by hand.
        </p>
        <p>
          Take Morbagh. In Hindi, <i>mor</i> brings a peacock to mind and{" "}
          <i>bagh</i> suggests a garden. Together, they give an Assam tea a
          sense of place before you’ve even opened the tin.
        </p>
      </div>
    </section>
  );
}
function Services() {
  return (
    <section className="mist" id="services">
      <div className="wrap block" data-reveal="">
        <Label>Our services</Label>
        <h2>
          What can we name <em>for you?</em>
        </h2>
        <div className="service-grid">
          <div className="service-images">
            {services.map((item, i) => (
              <img
                key={item.title}
                hidden={i !== 0}
                width="800"
                height="660"
                loading="lazy"
                src={item.image}
                alt=""
              />
            ))}
          </div>
          <div className="accordion">
            {services.map((s, i) => (
              <details key={s.title} name="services" open={i === 0}>
                <summary>
                  <small>0{i + 1}</small>
                  {s.title}
                </summary>
                <div>
                  <p>{s.description}</p>
                  <ul>
                    {s.steps.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                  <a
                    className="text-link"
                    href="#contact"
                    data-service={s.title}
                  >
                    Enquire about {s.title.toLowerCase()}
                  </a>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
function Pricing() {
  return (
    <section className="ink" id="pricing">
      <div className="wrap block pricing" data-reveal="">
        <div>
          <Label>Pricing</Label>
          <h2>
            Expert naming
            <br />
            from <em>₹1 lakh.</em>
          </h2>
          <ul className="ticks">
            {deliverables.map((text) => (
              <li key={text}>
                <Icon id="tick" size={20} />
                {text}
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn accent">
            Discuss your brief
          </a>
        </div>
        <div className="process">
          <h3>What goes into the fee?</h3>
          <p>
            We explore hundreds of possibilities before you see the first ten.
            Here’s how we get there.
          </p>
          {processSteps.map(([q, a], i) => (
            <details key={q} name="process" open={i === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
          <p className="note">
            Checks are preliminary. The relevant authorities decide trademark
            registration and company name approval. Your written proposal
            confirms the scope and fee.
          </p>
        </div>
      </div>
    </section>
  );
}
function Testimonials() {
  return (
    <section id="testimonials" className="warm">
      <div className="wrap block" data-carousel="" data-reveal="">
        <div className="section-head">
          <div>
            <Label>Testimonials</Label>
            <h2>In our clients’ words.</h2>
          </div>
          <div className="reviews-nav">
            <a href="/testimonials/" className="text-link">
              View all testimonials
            </a>
            <ControlPair label="testimonial" />
          </div>
        </div>
        <div aria-live="polite" aria-atomic="true">
          {reviews.map(({ name, role, quote }, i) => (
            <figure
              key={name}
              className="review"
              data-slide=""
              hidden={i !== 0}
            >
              <div className="quotes" aria-hidden="true">
                “
              </div>
              <div>
                <blockquote>{quote}</blockquote>
                <figcaption>
                  <span className="initials">
                    {name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                  <div>
                    <b>{name}</b>
                    <span>{role}</span>
                  </div>
                </figcaption>
              </div>
              <span className="count">0{i + 1} / 05</span>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
function Contact() {
  return (
    <section id="contact" className="contact ink">
      <div className="wrap block contact-grid">
        <div>
          <Label>Contact</Label>
          <h2>
            Let’s name <br />
            <em>your next idea.</em>
          </h2>
          <p>Based in {site.location}. Working worldwide.</p>
          <address>
            <a href={"mailto:" + site.email}>
              <Icon id="email" />
              {site.email}
            </a>
            <a href={"tel:" + site.dial}>
              <Icon id="phone" />
              {site.phone}
            </a>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
              <Icon id="wa" />
              Chat on WhatsApp
            </a>
          </address>
        </div>
        <form method="post" id="brief" data-address={site.email} data-chat={site.whatsapp}>
          <label>
            Your name
            <input name="person" autoComplete="name" required maxLength={70} />
          </label>
          <label>
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={110}
            />
          </label>
          <label>
            Phone (optional)
            <input name="phone" type="tel" autoComplete="tel" maxLength={25} />
          </label>
          <label>
            What are you naming?
            <select name="service">
              {services.map((s) => (
                <option key={s.title}>{s.title}</option>
              ))}
              <option>Other</option>
            </select>
          </label>
          <label className="wide">
            Project brief
            <textarea
              required
              name="message"
              rows="4"
              placeholder="What do you offer, who is it for and where will you launch?"
              maxLength={750}
            />
          </label>
          <p className="wide note">
            Choose an app to review and send your brief. This site doesn’t store
            your details. Please avoid confidential or sensitive information.
          </p>
          <div className="wide actions">
            <button disabled type="submit" value="mail" className="btn accent">
              <Icon id="email" size={19} />
              Draft email
            </button>
            <button disabled className="btn line" type="submit" value="chat">
              <Icon id="wa" size={20} />
              WhatsApp
            </button>
          </div>
          <noscript><p className="wide">Enable JavaScript to prepare a draft, or use the direct contact links.</p></noscript>
          <output role="status" className="wide"></output>
        </form>
      </div>
      <section id="privacy" className="wrap" aria-label="Enquiry privacy notice">
        <h2>Enquiry privacy</h2>
        <p>The website prepares an email or WhatsApp draft on your device; it does not save your enquiry in a website database. If you choose WhatsApp, your draft is included in the link to that service. Once you send a message, it is handled by the selected service and the agency. Please do not include sensitive information. Contact us at <a href={"mailto:" + site.email}>{site.email}</a> for questions about your information, corrections or deletion.</p>
      </section>
    </section>
  );
}
export default function Home() {
  return (
    <main id="main">
      <Data
        value={{
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Naming.co.in",
          url: site.url,
          email: site.email,
          telephone: site.dial,
          foundingDate: "2013",
          logo: site.url + "/logo.webp",
          image: site.url + "/images/frojo-1200.webp",
          areaServed: "Worldwide",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Delhi NCR",
            addressCountry: "IN",
          },
        }}
      />
      <Hero />
      <section className="wrap block" id="portfolio" data-reveal="">
        <div className="section-head">
          <div>
            <Label>Selected work</Label>
            <h2>Names in the wild.</h2>
          </div>
          <a className="btn line" href="/portfolio/">
            All 25 projects
          </a>
        </div>
        <Work
          items={[
            "Artella",
            "Morbagh",
            "FirstHalt",
            "Bonzelo",
            "Tynimo",
            "Zadley",
          ].map((name) => projects.find((a) => a.name === name))}
        />
      </section>
      <Services />
      <About />
      <Pricing />
      <Testimonials />
      <section className="wrap block" data-reveal="">
        <div className="section-head">
          <div>
            <Label>Naming Insights</Label>
            <h2>Before you choose a name.</h2>
          </div>
          <a className="btn line" href="/naming-insights/">
            All 100 articles
          </a>
        </div>
        <div className="guides">
          {[0, 12, 33].map((i) => (
            <ArticleCard key={i} item={guides[i]} />
          ))}
        </div>
      </section>
      <section className="wrap block faq" id="faq">
        <div>
          <Label>FAQs</Label>
          <h2>Good questions.</h2>
        </div>
        <div className="questions">
          {faqs.map(([q, a], i) => (
            <details key={q} className={i > 4 ? "extra" : ""} name="faq">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
          <button
            id="more-faq"
            className="text-link"
            aria-expanded="false"
            hidden
          >
            Show all 20 questions
          </button>
        </div>
      </section>
      <Contact />
    </main>
  );
}
