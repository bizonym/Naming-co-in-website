import assert from "node:assert/strict";
import { crm } from "./security.mjs";
import { stubGoogle } from "./check-analytics.mjs";

// Exercise the production export without sending an enquiry to the live CRM
// (ported from the Bizonym website's check).
export async function checkInquiry(page, base) {
  const endpoint = crm.endpoint;
  const challenge = "https://challenges.cloudflare.com";
  const script = challenge + "/turnstile/v0/api.js?render=explicit";
  const packets = [];
  let loads = 0, response;
  const nextResponse = () => {
    let send;
    response = new Promise((resolve) => { send = resolve; });
    return send;
  };
  await page.route(script, (route) => {
    loads++;
    return route.fulfill({
      contentType: "application/javascript",
      body: `window.turnstile={
        render(node,options){window.qaChallenge=options;const f=document.createElement('iframe');f.title='Security verification';f.src='${challenge}/test-widget';node.append(f);return 'widget'},
        execute(){window.qaExecutions=(window.qaExecutions||0)+1},reset(){},remove(){}}`,
    });
  });
  await page.route(challenge + "/test-widget", (r) => r.fulfill({ contentType: "text/html", body: "Verification" }));
  await page.route(endpoint, async (route) => {
    const request = route.request();
    assert.equal(request.method(), "POST");
    assert.equal(request.headers()["content-type"], "application/json");
    assert.equal(request.headers().cookie, undefined);
    packets.push(request.postDataJSON());
    const status = await response;
    await route.fulfill({ status, json: { ok: status >= 200 && status < 300 } });
  });
  // Run with analytics allowed, to prove leads are reported without personal details.
  await stubGoogle(page);
  await page.goto(base + "/");
  await page.evaluate(() => localStorage.setItem("analytics-consent", "granted"));
  await page.reload();
  await page.waitForFunction(() => document.querySelector("#brief button[type=submit]")?.disabled === false);
  const leads = () => page.evaluate(() => (window.dataLayer || []).filter((a) => a[1] === "generate_lead").length);
  const button = page.locator("#brief button[type=submit]");
  const status = page.locator("#brief [role=alert]");
  const panel = page.locator(".brief-status");
  const field = (name) => page.locator('#brief [name="' + name + '"]');
  await page.locator('[data-service="brand"]').evaluate((a) => a.click());
  assert.equal(await field("service").inputValue(), "brand");
  await field("name").fill("QA Visitor");
  await field("brief").fill("Synthetic inquiry");
  await button.click();
  assert.equal(await field("email").evaluate((e) => e.validity.valueMissing), true);
  await field("email").fill("qa@example.invalid");
  assert.equal(await field("phoneCountry").inputValue(), "91");
  await button.click();
  assert.equal(await field("phoneNumber").evaluate((e) => e.validity.valueMissing), true);
  await field("phoneNumber").fill("12345");
  await button.click();
  assert.equal(await field("phoneNumber").evaluate((e) => e.validity.customError), true);
  await field("phoneCountry").fill("+4a4");
  assert.equal(await field("phoneCountry").inputValue(), "44");
  assert.equal(loads, 0, "Turnstile must not load before a valid submit");
  await field("phoneNumber").fill("+44 (20) 1234-5678");
  await button.click();
  await page.waitForFunction(() => window.qaExecutions === 1);
  assert(await button.isDisabled());
  await panel.getByText("Verifying secure access").waitFor();
  assert.deepEqual(
    await page.evaluate(() => ["action", "appearance", "execution"].map((k) => window.qaChallenge[k])),
    ["lead_submit", "interaction-only", "execute"],
  );
  await page.evaluate(() => window.qaChallenge["expired-callback"]());
  await status.getByText(/expired/i).waitFor();
  assert.equal(packets.length, 0);
  // A failed and an unexpected response keep the data; the retry reuses the submission ID.
  for (const [i, http] of [503, 201, 200].entries()) {
    await button.click();
    await page.waitForFunction((n) => window.qaExecutions === n, i + 2);
    const respond = nextResponse();
    const sent = page.waitForRequest(endpoint);
    await page.evaluate((n) => { window.qaChallenge.callback("test-token-" + n); window.qaChallenge.callback("duplicate"); }, i);
    await sent;
    await panel.getByText("Sending your enquiry").waitFor();
    respond(http);
    if (http !== 200) {
      await status.getByText(/retry/i).waitFor();
      assert.equal(await leads(), 0, "generate_lead only after the CRM confirms");
      assert.equal(await field("phoneCountry").inputValue(), "44");
      assert.equal(await field("phoneNumber").inputValue(), "+44 20 12345678");
    }
  }
  await panel.getByText(/Thank you, QA!/).waitFor();
  assert.equal(await leads(), 1);
  assert.equal(await field("name").inputValue(), "");
  assert.equal(await field("service").inputValue(), "");
  assert.equal(packets.length, 3);
  assert.equal(loads, 1);
  assert.match(packets[0].submissionId, /^[a-f0-9-]{14}4[a-f0-9-]{21}$/i);
  for (const [i, p] of packets.entries())
    assert.deepEqual(p, {
      website: crm.website, form: "contact", version: 1, submissionId: packets[0].submissionId,
      sourcePath: "/", token: "test-token-" + i,
      fields: { name: "QA Visitor", email: "qa@example.invalid", phone: "+442012345678", service: "brand", brief: "Synthetic inquiry" },
    });
  await panel.getByRole("button", { name: "Send another enquiry" }).click();
  await panel.waitFor({ state: "hidden" });
  // An uncertain result followed by edited fields asks before creating a new submission.
  await field("name").fill("QA Visitor");
  await field("email").fill("qa@example.invalid");
  await field("phoneNumber").fill("98765 43210");
  await field("brief").fill("Another synthetic inquiry");
  await button.click();
  await page.waitForFunction(() => window.qaExecutions === 5);
  const fail = nextResponse();
  const failed = page.waitForRequest(endpoint);
  await page.evaluate(() => window.qaChallenge.callback("another-test-token"));
  await failed;
  fail(503);
  await status.getByText(/retry/i).waitFor();
  await field("brief").fill("Changed synthetic inquiry");
  page.once("dialog", (d) => d.dismiss());
  await button.click();
  assert.equal(await page.evaluate(() => window.qaExecutions), 5);
  page.once("dialog", (d) => d.accept());
  await button.click();
  await page.waitForFunction(() => window.qaExecutions === 6);
  const succeed = nextResponse();
  const changed = page.waitForRequest(endpoint);
  await page.evaluate(() => window.qaChallenge.callback("changed-test-token"));
  await changed;
  succeed(200);
  await panel.getByText(/Thank you/).waitFor();
  assert.equal(packets[3].fields.phone, "+919876543210");
  assert.notEqual(packets[3].submissionId, packets[0].submissionId);
  assert.notEqual(packets[4].submissionId, packets[3].submissionId);
  assert.equal(packets[4].fields.brief, "Changed synthetic inquiry");
  assert.equal(await leads(), 2);
  // Nothing the visitor typed may appear in anything queued for Google Analytics.
  const sentToGA = await page.evaluate(() => JSON.stringify((window.dataLayer || []).map((a) => Array.from(a))));
  for (const pii of ["QA Visitor", "qa@example.invalid", "2012345678", "9876543210", "Synthetic", "synthetic"])
    assert(!sentToGA.includes(pii), "Personal data reached the analytics queue: " + pii);
  assert(sentToGA.includes('"generate_lead",{"form_id":"contact","lead_source":"website_form","service":"brand"}'));
  assert(
    (await page.locator('.contact address a[href*="wa.me"]').getAttribute("href")).endsWith(
      "?text=Hi%2C%20I%20would%20like%20to%20know%20more%20about%20your%20brand%2Fbusiness%20naming%20service.",
    ),
  );
  await page.unroute(endpoint);
  await page.unroute(script);
  await page.unroute(challenge + "/test-widget");
}
