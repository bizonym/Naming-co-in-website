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
import crm from "../content/crm.json";

const serviceOptions = Object.entries(crm.fields.service.options);
const serviceKey = (title) =>
  serviceOptions.find(([, label]) => label === title)?.[0] ?? "";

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
                    data-service={serviceKey(s.title)}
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
        <div className="brief-wrap">
          <div className="brief-stage">
            <form
              method="post"
              id="brief"
              data-endpoint={crm.endpoint}
              data-sitekey={crm.turnstileSiteKey}
              data-website={crm.website}
              data-form={crm.form}
              data-version={crm.version}
            >
              <label>
                Your name
                <input name="name" autoComplete="name" required maxLength={crm.fields.name.maxLength} />
              </label>
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={crm.fields.email.maxLength}
                />
              </label>
              <div className="phone-group" role="group" aria-labelledby="phone-label">
                <span id="phone-label">Phone number</span>
                <div className="phone-inputs">
                  <span className="phone-code">
                    <input
                      name="phoneCountry"
                      type="text"
                      inputMode="numeric"
                      required
                      autoComplete="tel-country-code"
                      maxLength={4}
                      defaultValue="91"
                      aria-label="Country code"
                    />
                  </span>
                  <input
                    name="phoneNumber"
                    type="tel"
                    inputMode="numeric"
                    required
                    autoComplete="tel-national"
                    maxLength={20}
                    placeholder="Mobile number"
                    aria-label="Phone number without country code"
                  />
                </div>
              </div>
              <label>
                What are you naming?
                <select name="service" defaultValue="">
                  <option value="">Select a service</option>
                  {serviceOptions.map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="wide">
                Project brief
                <textarea
                  required
                  name="brief"
                  rows="4"
                  placeholder="What do you offer, who is it for and where will you launch?"
                  maxLength={crm.fields.brief.maxLength}
                />
              </label>
              <p className="wide note">
                Your enquiry is sent to Naming.co.in and stored so we can
                respond. Please leave out confidential information.{" "}
                <a href="#privacy">Enquiry privacy</a>
              </p>
              <label className="wide consent-check">
                <input type="checkbox" name="pricingAck" required />
                <span>
                  I have reviewed the pricing details and understand that
                  Naming.co.in’s brand, business and product naming
                  consultation fees start at ₹1,00,000/- (₹1 Lakh).
                </span>
              </label>
              <div className="wide actions">
                <button disabled type="submit" className="btn accent">
                  <Icon id="email" size={19} />
                  Submit enquiry
                </button>
              </div>
              <noscript>
                <p className="wide">
                  Enable JavaScript to submit an enquiry, or use the direct
                  contact links.
                </p>
              </noscript>
              <p className="wide notice" role="alert"></p>
            </form>
            <div className="brief-status" role="status" aria-live="polite" hidden>
              <svg className="status-icon loader" viewBox="0 0 96 96" aria-hidden="true">
                <defs>
                  <linearGradient id="brief-loader" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#ff8200" />
                    <stop offset="1" stopColor="#ee3500" />
                  </linearGradient>
                </defs>
                <circle cx="48" cy="48" r="42" fill="none" stroke="#ffffff1f" strokeWidth="5" />
                <circle className="spin" cx="48" cy="48" r="42" fill="none" stroke="url(#brief-loader)" strokeWidth="5" strokeLinecap="round" pathLength="100" strokeDasharray="28 72" />
                <path className="glyph shield" d="M48 27 64 33v12c0 11-7 19-16 23-9-4-16-12-16-23V33l16-6Zm-7 21 5 5 10-10" fill="none" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
                <path className="glyph fly plane" d="M30 47 66 31 58 66 46 54 66 31M46 54l-3 11 9-7" fill="none" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <svg className="status-icon success-mark" viewBox="0 0 96 96" aria-hidden="true">
                <defs>
                  <linearGradient id="brief-success" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#ff8200" />
                    <stop offset="1" stopColor="#ee3500" />
                  </linearGradient>
                </defs>
                <circle className="burst" cx="48" cy="48" r="44" fill="url(#brief-success)" />
                <circle className="ring" cx="48" cy="48" r="44" fill="none" stroke="url(#brief-success)" strokeWidth="4" />
                <path className="tick" d="M29 49.5 42 62 67 35" fill="none" stroke="white" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <h3 tabIndex={-1}></h3>
              <p></p>
              <button type="button" className="btn line again">
                Send another enquiry
              </button>
              <ol className="status-steps" aria-hidden="true">
                <li data-step="verifying"><span></span>Security check</li>
                <li data-step="submitting"><span></span>Sending enquiry</li>
                <li data-step="success"><span></span>Received</li>
              </ol>
            </div>
          </div>
          {/* Cloudflare Turnstile mounts here; it only takes space if a visitor must interact. */}
          <div className="brief-widget"></div>
        </div>
      </div>
      <section id="privacy" className="wrap" aria-label="Enquiry privacy notice">
        <h2>Enquiry privacy</h2>
        <p>When you submit the enquiry form, Cloudflare Turnstile checks that the submission is genuine. Your name, email, phone number and project brief are then sent to and stored in our enquiry system so we can reply and discuss your project. We do not sell your information. The email and WhatsApp links on this page open those services directly, and their own privacy practices apply. Please do not include sensitive information. Contact us at <a href={"mailto:" + site.email}>{site.email}</a> for questions about your information, corrections or deletion.</p>
        <p>With your permission, we use Google Analytics to understand how visitors use this site, such as which pages are viewed and whether an enquiry was sent. It never receives your name, email, phone number or enquiry. Google signals and advertising features are off. You can change your choice at any time with “Cookie settings” at the bottom of every page.</p>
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
            "Bumtum",
            "Morbagh",
            "Tufcon",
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
