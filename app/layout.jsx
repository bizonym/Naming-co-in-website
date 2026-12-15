import "./globals.css";
import Script from "next/script";
import { preload } from "react-dom";
import { Header, Footer } from "../components/core";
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
        <Script src="/site.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
