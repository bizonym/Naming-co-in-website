import "./globals.css";
import Script from "next/script";
import { preload } from "react-dom";
import { Header, Footer, WhatsAppButton } from "../components/core";
import { site } from "../content/site";
export const metadata = {
  metadataBase: new URL(site.url),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};
export default function RootLayout({ children }) {
  // React emits this once; a hand-written <link> in <head> was being output twice.
  preload("/fonts/dm-sans.woff2", {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  });
  return (
    <html lang="en-IN">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        {/* Floating WhatsApp button detached (not deleted). Re-enable by restoring: <WhatsAppButton /> */}
        {/* Shown by site.js until the visitor chooses; Google Analytics loads only after "Allow". */}
        <div
          id="consent"
          className="consent"
          role="region"
          aria-label="Analytics consent"
          data-ga={site.gaId}
          hidden
        >
          <p>
            May we use Google Analytics to understand how visitors use this
            site? It never receives your enquiry details.{" "}
            <a href="/#privacy">Learn more</a>
          </p>
          <div className="consent-actions">
            <button type="button" className="btn line" data-consent="denied">
              No thanks
            </button>
            <button type="button" className="btn accent" data-consent="granted">
              Allow analytics
            </button>
          </div>
        </div>
        <Script src="/site.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
