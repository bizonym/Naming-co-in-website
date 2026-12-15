import assert from "node:assert/strict";

// GA4 consent behaviour on the production export. Google is never contacted:
// gtag.js is answered with an empty stub and every request to it is counted.
export const GA_ID = "G-8L9PWV6EW5";
export const GA_SCRIPT = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
export async function stubGoogle(page) {
  const hits = { script: 0, other: 0 };
  await page.route(GA_SCRIPT, (r) => { hits.script++; return r.fulfill({ contentType: "application/javascript", body: "" }); });
  await page.route(/google-analytics\.com|analytics\.google\.com/, (r) => { hits.other++; return r.abort(); });
  return hits;
}
export async function checkAnalytics(context, base) {
  const page = await context.newPage();
  const hits = await stubGoogle(page);
  const banner = page.locator("#consent");
  await page.goto(base + "/portfolio/");
  await banner.waitFor();
  assert.equal(hits.script, 0, "GA must not load before consent");
  // Decline: nothing loads, and the choice is remembered.
  await banner.getByRole("button", { name: "No thanks" }).click();
  assert(await banner.isHidden());
  await page.reload();
  await page.waitForLoadState("load");
  assert(await banner.isHidden());
  assert.equal(hits.script, 0);
  // Reopen from the footer and allow: one page_view config per page load.
  await page.getByRole("button", { name: "Cookie settings" }).click();
  await banner.getByRole("button", { name: "Allow analytics" }).click();
  await page.waitForFunction(() => document.querySelector('script[src*="googletagmanager.com/gtag/js"]'));
  await page.waitForTimeout(300);
  assert.equal(hits.script, 1);
  const layer = () => page.evaluate(() => (window.dataLayer || []).map((a) => Array.from(a)));
  let entries = await layer();
  assert.equal(entries.filter(([k]) => k === "config").length, 1);
  const config = entries.find(([k]) => k === "config");
  assert.equal(config[1], GA_ID);
  assert.equal(config[2].allow_google_signals, false);
  await page.goto(base + "/portfolio/artella/?utm_source=test&email=qa%40example.invalid#x");
  await page.waitForFunction(() => document.querySelector('script[src*="googletagmanager.com/gtag/js"]'));
  entries = await layer();
  assert(await banner.isHidden());
  assert.equal(
    entries.find(([k]) => k === "config")[2].page_location,
    base + "/portfolio/artella/?utm_source=test",
    "Only path and utm_* tags may reach GA",
  );
  // Withdraw consent: GA is disabled for the rest of the visit.
  await page.getByRole("button", { name: "Cookie settings" }).click();
  await banner.getByRole("button", { name: "No thanks" }).click();
  assert.equal(await page.evaluate((id) => window["ga-disable-" + id], GA_ID), true);
  await page.close();
}
