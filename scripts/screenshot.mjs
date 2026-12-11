// Playwright verification. Usage: node scripts/screenshot.mjs (server on :3000)
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";

const BASE = process.env.BASE ?? "http://localhost:3000";
const OUT = new URL("../screenshots/", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
mkdirSync(OUT, { recursive: true });

const viewports = [
  { w: 1440, h: 900 },
  { w: 820, h: 1180 },
  { w: 390, h: 844 },
];
const ids = ["home", "services", "industries", "work", "trace", "applications", "loop", "research", "about", "process", "testimonials", "contact"];
const report = { failures: [], notes: [], viewports: {} };
const fail = (m) => report.failures.push(m);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function setup(browser, vp, reduced = false) {
  const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, reducedMotion: reduced ? "reduce" : "no-preference" });
  const page = await ctx.newPage();
  const logs = [];
  page.on("console", (m) => {
    // The 500 is the intentionally mocked failure in the form error-state test.
    if (m.type() === "error" && !m.text().includes("status of 500")) logs.push(`console.error: ${m.text()}`);
  });
  page.on("pageerror", (e) => logs.push(`pageerror: ${e.message}`));
  await page.addInitScript(() => {
    window.__cls = 0;
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  await page.goto(BASE, { waitUntil: "networkidle" });
  return { ctx, page, logs };
}

async function scrollThrough(page) {
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 500) {
    await page.mouse.wheel(0, 500);
    await sleep(180);
  }
  await sleep(600);
}

async function jump(page, id) {
  await page.evaluate((i) => {
    const el = document.getElementById(i);
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY);
  }, id);
  await sleep(900);
}

const browser = await chromium.launch();

for (const vp of viewports) {
  const tag = String(vp.w);
  const { ctx, page, logs } = await setup(browser, vp);
  const r = (report.viewports[tag] = {});
  await scrollThrough(page);
  for (const id of [...ids]) {
    await jump(page, id);
    await page.screenshot({ path: `${OUT}${tag}-${id}-view.png` });
    await page.locator(`#${id}`).screenshot({ path: `${OUT}${tag}-${id}.png` }).catch((e) => fail(`${tag} ${id} section shot: ${e.message.slice(0, 80)}`));
  }
  await jump(page, "contact");
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await sleep(900);
  await page.locator("footer").screenshot({ path: `${OUT}${tag}-footer.png` });
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(600);
  await page.screenshot({ path: `${OUT}${tag}-full.png`, fullPage: true });

  // Overflow
  const overflow = await page.evaluate(() => {
    const iw = window.innerWidth;
    const bad = [];
    document.querySelectorAll("body *").forEach((el) => {
      const b = el.getBoundingClientRect();
      if (b.width > 0 && b.right > iw + 1 && !el.closest("[aria-hidden='true']") && getComputedStyle(el).position !== "fixed") bad.push(`${el.tagName}.${String(el.className).slice(0, 40)} right=${Math.round(b.right)}`);
    });
    return { sw: document.documentElement.scrollWidth, iw, bad: bad.slice(0, 8) };
  });
  r.overflow = overflow;
  if (overflow.sw > overflow.iw) fail(`${tag}: horizontal overflow scrollWidth ${overflow.sw} > ${overflow.iw}`);
  if (overflow.bad.length) report.notes.push(`${tag}: elements past viewport: ${overflow.bad.join(" | ")}`);

  r.cls = await page.evaluate(() => window.__cls);
  if (r.cls > 0.1) fail(`${tag}: CLS ${r.cls}`);

  // Nav
  if (vp.w >= 1360) {
    for (const menu of ["services", "industries", "solutions", "platform", "work", "about", "process"]) {
      const trigger = page.locator(`#menu-trigger-${menu}`);
      await trigger.click();
      await sleep(250);
      if ((await trigger.getAttribute("aria-expanded")) !== "true") fail(`menu ${menu}: did not open`);
      await trigger.click();
      await sleep(250);
      if ((await trigger.getAttribute("aria-expanded")) !== "false") fail(`menu ${menu}: did not close`);
    }
    for (const href of ["contact"]) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await sleep(500);
      await page.locator(`header a[href="#${href}"]:visible`).first().click();
      await sleep(2200);
      const res = await page.evaluate((id) => ({
        hash: location.hash,
        top: document.getElementById(id).getBoundingClientRect().top,
        cur: document.querySelector(`header nav a[href="#${id}"]`)?.getAttribute("aria-current") ?? document.querySelector(`header a[href="#${id}"]`)?.getAttribute("aria-current"),
      }), href);
      if (res.hash !== `#${href}` || Math.abs(res.top) > 140 || res.cur !== "true") fail(`nav ${href}: ${JSON.stringify(res)}`);
      r[`nav-${href}`] = res;
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await sleep(400);
  } else {
    const toggle = page.locator("#menu-toggle");
    if (!(await toggle.isVisible())) fail(`${tag}: menu toggle hidden`);
    if (await page.locator("header nav[aria-label=Primary]").isVisible()) fail(`${tag}: desktop nav visible`);
    await toggle.click();
    await sleep(900);
    if ((await toggle.getAttribute("aria-expanded")) !== "true") fail(`${tag}: menu not expanded`);
    await page.screenshot({ path: `${OUT}${tag}-menu-open.png` });
    await page.keyboard.press("Escape");
    await sleep(700);
    if ((await toggle.getAttribute("aria-expanded")) !== "false") fail(`${tag}: Escape did not close menu`);
    await toggle.click();
    await sleep(700);
    await page.locator("#mobile-menu a[href='#process']").click();
    await sleep(2500);
    const res = await page.evaluate(() => ({ exp: document.getElementById("menu-toggle").getAttribute("aria-expanded"), top: document.getElementById("process").getBoundingClientRect().top }));
    if (res.exp !== "false" || Math.abs(res.top) > 140) fail(`${tag}: menu link nav ${JSON.stringify(res)}`);
    r.menuLink = res;
  }

  // Form
  await jump(page, "contact");
  const form = page.locator("form[aria-label='Contact form']");
  await form.scrollIntoViewIfNeeded();
  await page.locator("button[type=submit]").click();
  await sleep(500);
  const nErr = await page.locator("form [role=alert]").count();
  const focused = await page.evaluate(() => document.activeElement?.getAttribute("name"));
  if (nErr < 4) fail(`${tag}: expected >=4 errors on empty submit, got ${nErr}`);
  if (focused !== "name") fail(`${tag}: first invalid not focused (${focused})`);
  await page.locator("#contact").screenshot({ path: `${OUT}${tag}-form-invalid.png` });
  await page.fill("#contact-name", "Ada Lovelace");
  await page.fill("#contact-email", "not-an-email");
  await page.selectOption("#contact-budget", "₹1 lakh – ₹3 lakh");
  await page.fill("#contact-message", "too short");
  await page.locator("button[type=submit]").click();
  await sleep(400);
  const emailErr = await page.locator("#contact-email-error").count();
  const msgErr = await page.locator("#contact-message-error").count();
  if (!emailErr || !msgErr) fail(`${tag}: invalid email/message errors missing`);
  await page.fill("#contact-email", "ada@example.com");
  await page.fill("#contact-message", "We need a payments platform built within the next quarter.");
  await page.locator("button[type=submit]").click();
  await page.locator("form [role=status], #contact [role=status]").first().waitFor({ timeout: 5000 }).catch(() => fail(`${tag}: success state not shown`));
  await sleep(300);
  await page.locator("#contact").screenshot({ path: `${OUT}${tag}-form-success.png` });

  // Error state
  await page.reload({ waitUntil: "networkidle" });
  await page.route("**/api/contact", (route) => route.fulfill({ status: 500, contentType: "application/json", body: "{}" }));
  await jump(page, "contact");
  await page.fill("#contact-name", "Ada Lovelace");
  await page.fill("#contact-email", "ada@example.com");
  await page.selectOption("#contact-budget", "₹10 lakh+");
  await page.fill("#contact-message", "We need a payments platform built within the next quarter.");
  await page.locator("button[type=submit]").click();
  await sleep(700);
  const alertText = await page.locator("form [role=alert]").first().textContent().catch(() => "");
  if (!alertText) fail(`${tag}: error state not shown`);
  await page.locator("#contact").screenshot({ path: `${OUT}${tag}-form-error.png` });

  r.consoleErrors = logs;
  if (logs.length) fail(`${tag}: console errors ${logs.join(" | ").slice(0, 300)}`);
  await ctx.close();
}

// Reduced motion
{
  const { ctx, page, logs } = await setup(browser, viewports[2], true);
  await scrollThrough(page);
  const hidden = await page.evaluate(() => [...document.querySelectorAll("[data-reveal]")].filter((e) => getComputedStyle(e).opacity !== "1").length);
  if (hidden) fail(`reduced-motion: ${hidden} reveal elements not visible`);
  if (logs.length) fail(`reduced-motion console: ${logs.join("|")}`);
  report.viewports.reduced = { hidden, logs };
  await ctx.close();
}

// API checks
const post = (body, headers = { "content-type": "application/json" }) => fetch(`${BASE}/api/contact`, { method: "POST", headers, body });
const good = { name: "Ada Lovelace", email: "ada@example.com", company: "", budget: "₹10 lakh+", message: "We need a payments platform built within the next quarter." };
const api = {};
api.valid = (await post(JSON.stringify(good))).status;
api.invalid = (await post(JSON.stringify({ ...good, email: "x" }))).status;
api.badjson = (await post("{nope")).status;
api.honeypot = (await post(JSON.stringify({ ...good, website: "spam.example" }))).status;
api.wrongType = (await post("a=b", { "content-type": "text/plain" })).status;
api.get = (await fetch(`${BASE}/api/contact`)).status;
report.api = api;
if (api.valid !== 200 && api.valid !== 429) fail(`api valid ${api.valid}`);
if (api.invalid !== 422 && api.invalid !== 429) fail(`api invalid ${api.invalid}`);
if (api.badjson !== 400 && api.badjson !== 429) fail(`api badjson ${api.badjson}`);
if (api.get !== 405) fail(`api GET ${api.get}`);

await browser.close();
writeFileSync(`${OUT}report.json`, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
process.exit(report.failures.length ? 1 : 0);
