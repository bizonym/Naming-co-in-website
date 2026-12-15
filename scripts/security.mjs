import { readFileSync } from "node:fs";
// The enquiry form talks to the central CRM and Cloudflare Turnstile only.
export const crm = JSON.parse(
  readFileSync(new URL("../content/crm.json", import.meta.url), "utf8"),
);
const leadApi = new URL(crm.endpoint).origin;
const turnstile = "https://challenges.cloudflare.com";
// Google Analytics 4 (Google's documented GA4 hosts; Google signals and ads are off,
// so no doubleclick hosts). Scripts only from the exact gtag host; regional collection
// endpoints (e.g. region1.google-analytics.com) need the host wildcards for beacons.
const gaScript = "https://www.googletagmanager.com";
const gaBeacons = "https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com";
export const contentPolicy = `default-src 'none'; base-uri 'none'; object-src 'none'; form-action 'none'; img-src 'self' ${gaBeacons}; script-src 'self' https://static.cloudflareinsights.com ${turnstile} ${gaScript}; style-src 'self'; font-src 'self'; connect-src 'self' https://cloudflareinsights.com ${leadApi} ${gaBeacons}; frame-src ${turnstile}; frame-ancestors 'none'`;
export const responseHeaders = {
  "Content-Security-Policy": contentPolicy,
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy":
    "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
};
