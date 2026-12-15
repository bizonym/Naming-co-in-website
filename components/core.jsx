import { site, nav } from "../content/site";

export function metadataFor(
  title,
  description,
  path = "/",
  image = "/images/frojo-1200.webp",
  type = "website",
) {
  const url = site.url + path;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      siteName: "Naming.co.in",
      title,
      description,
      url,
      locale: "en_IN",
      type,
      images: [site.url + image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [site.url + image],
    },
  };
}
export function Data({ value }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(value).replaceAll("<", "\\u003c"),
      }}
    />
  );
}
export function Icon({ id, size = 21 }) {
  const paths = {
    chat: (
      <path d="M21 11.5a9 9 0 0 1-9.2 8.9 10.5 10.5 0 0 1-4.2-.92L2.6 21 4 16.2A8.8 8.8 0 0 1 3 11.5a9 9 0 0 1 18 0ZM8 10h8m-8 4h5" />
    ),
    tiles: <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />,
    prev: <path d="m14 6-6 6 6 6" />,
    next: <path d="m10 6 6 6-6 6" />,
    tick: <path d="m4 12 5 5L20 6" />,
    close: <path d="m5 5 14 14M5 19 19 5" />,
    lens: (
      <>
        <circle cx="10.5" cy="10.5" r="7.3" />
        <path d="m16 16 5.4 5.4" />
      </>
    ),
    phone: (
      <path d="M7 3H4Q2 3 3 8c2 7 6 11 13 13q5 1 5-1v-4l-5-2-2 2q-4-2-6-6l2-2-2-5Z" />
    ),
    email: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="3" />
        <path d="m3 6 9 7 9-7" />
      </>
    ),
    wa: (
      <>
        <path d="M3.7 17A9.9 9.9 0 1 1 7 20.4L2 22Z" />
        <path
          stroke="none"
          fill="currentColor"
          d="M8.5 6.4c.4 0 .65.1.84.56l1.05 2.5c.15.38.03.62-.2.89l-.8.95c-.18.25-.1.42.05.66.85 1.37 1.93 2.26 3.43 2.88.36.16.56.09.76-.16l.98-1.24c.22-.28.47-.27.83-.13l2.34 1.12c.34.18.45.28.41.65-.09 1.32-1.12 2.48-2.72 2.59-1.7.12-4.65-1.12-6.54-3.15-1.7-1.79-3.2-4.02-2.63-6.06.28-1.05 1.01-2.06 2.2-2.06Z"
        />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[id]}
    </svg>
  );
}
export function Sun() {
  return (
    <svg
      className="sun"
      width="22"
      height="22"
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
    >
      {Array.from({ length: 6 }, (_, i) => (
        <rect
          key={i}
          x="13.9"
          y=".5"
          width="4.2"
          height="31"
          rx=".6"
          transform={"rotate(" + i * 30 + " 16 16)"}
        />
      ))}
    </svg>
  );
}
export function Label({ children }) {
  return (
    <div className="label">
      <Sun />
      {children}
    </div>
  );
}
export function Logo() {
  return (
    <a className="logo" aria-label="Naming.co.in home" href="/">
      <img src="/logo.webp" width="426" height="208" alt="Naming.co.in" />
    </a>
  );
}
export function Header() {
  return (
    <header className="header">
      <div className="wrap bar">
        <Logo />
        <nav aria-label="Main navigation" id="menu">
          {nav.map(([name, href]) => (
            <a key={name} href={href}>
              {name}
            </a>
          ))}
          <a href="/#contact" className="mobile-contact">
            Contact
          </a>
        </nav>
        <a href="/#contact" className="btn dark talk">
          <Icon id="chat" size={19} />
          Let’s talk
        </a>
        <button
          id="menu-button"
          aria-controls="menu"
          aria-label="Toggle navigation"
          aria-expanded="false"
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-top">
          <Logo />
          <nav aria-label="Footer">
            {nav.map(([name, href]) => (
              <a key={name} href={href}>
                {name}
              </a>
            ))}
            <a href="/#faq">FAQs</a>
            <a href="/#privacy">Privacy</a>
            <a href="/#contact">Contact</a>
            <button type="button" data-consent-open hidden>
              Cookie settings
            </button>
          </nav>
        </div>
        <div className="fine">
          <p>© 2013–{new Date().getFullYear()} Naming.co.in</p>
          <p>
            We create names by hand. Trademark and company name approvals depend
            on the relevant authorities. Payments are non-refundable once the
            project begins.
          </p>
        </div>
      </div>
    </footer>
  );
}
// Floating WhatsApp button (same icon and behaviour as the Bizonym website).
// site.whatsapp already carries the pre-filled default message.
export function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={"Chat with Naming.co.in on WhatsApp at " + site.phone}
      title="Chat on WhatsApp"
    >
      <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true" fill="currentColor">
        <path
          fillRule="evenodd"
          d="M16.1 1.35a14.42 14.42 0 0 0-12.5 21.6l-2.06 7.65 7.83-2.05A14.43 14.43 0 1 0 16.1 1.35Zm0 2.58a11.86 11.86 0 1 1-6.03 22.08l-.46-.26-4.46 1.17 1.2-4.32-.29-.48A11.86 11.86 0 0 1 16.1 3.93Z"
        />
        <path
          d="M12.2 9.12c-.24-.55-.5-.57-.96-.57h-.91c-.33 0-.83.13-1.27.6-.43.49-1.64 1.6-1.64 3.87s1.7 4.46 1.93 4.76c.24.31 3.3 5.02 8 6.87 3.9 1.52 4.63.86 5.5.78.85-.08 2.8-1.14 3.19-2.24.39-1.1.39-2.05.27-2.25-.12-.19-.43-.31-.9-.55-.46-.23-2.75-1.35-3.18-1.5-.43-.16-.74-.23-1.05.23-.31.47-1.2 1.51-1.47 1.82-.27.31-.54.36-1.01.12-.47-.23-1.97-.73-3.75-2.32-1.38-1.22-2.32-2.77-2.59-3.24-.28-.46-.03-.71.2-.94.2-.21.46-.54.7-.81.23-.27.31-.47.46-.78.16-.3.08-.58-.04-.81-.11-.24-1.04-2.53-1.48-3.57Z"
          transform="translate(1.1 1) scale(.89)"
        />
      </svg>
    </a>
  );
}
export function ArticleCard({ item, eager = false }) {
  return (
    <a
      className="guide-card"
      href={"/naming-insights/" + item.slug + "/"}
      data-group={item.category}
    >
      <div className="guide-art">
        <img
          src={item.image}
          alt={item.alt}
          width="400"
          height="400"
          loading={eager ? undefined : "lazy"}
        />
      </div>
      <div>
        <div className="meta">
          {item.category} <i /> {item.minutes}
        </div>
        <h3>{item.headline}</h3>
        <p>{item.summary}</p>
      </div>
    </a>
  );
}
export function ControlPair({ label }) {
  return (
    <div className="pair">
      {["prev", "next"].map((dir, i) => (
        <button
          type="button"
          key={dir}
          data-dir={i ? 1 : -1}
          aria-label={(i ? "Next " : "Previous ") + label}
        >
          <Icon id={dir} size={23} />
        </button>
      ))}
    </div>
  );
}
// `eager` = how many leading cards sit above the fold and should load immediately.
export function Work({ items, eager = 0 }) {
  return (
    <div className="works">
      {items.map((item, i) => (
        <div key={item.name} data-group={item.category}>
          <a className="work-card" href={`/portfolio/${item.slug}/`}>
            <span className="work-art">
              <img
                height="700"
                width="700"
                src={item.image}
                loading={i < eager ? undefined : "lazy"}
                alt=""
              />
            </span>
            <span className="work-title">
              <b>{item.name}</b>
              <span>{item.industry}</span>
              <i aria-hidden="true">→</i>
            </span>
          </a>
        </div>
      ))}
    </div>
  );
}
export function Filters({ items, noun }) {
  return (
    <div className="filters">
      <label>
        <Icon id="lens" />
        <input
          type="search"
          placeholder={"Search " + noun}
          aria-label={"Search " + noun}
          maxLength={80}
        />
      </label>
      <select aria-label={"Filter " + noun}>
        <option value="">
          All {noun === "articles" ? "topics" : "industries"}
        </option>
        {[...new Set(items.map((a) => a.category))].map((a) => (
          <option key={a}>{a}</option>
        ))}
      </select>
      <output aria-live="polite">
        {items.length} {noun}
      </output>
      <div className="empty" hidden>
        No matches. <button>Clear search and filters</button>
      </div>
    </div>
  );
}
export function EndCTA() {
  return (
    <section className="wrap end-cta">
      <h2>What are you naming?</h2>
      <a href="/#contact" className="btn accent">
        Start a project
      </a>
    </section>
  );
}
