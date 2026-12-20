#!/usr/bin/env node
/**
 * Read-only AdSense and production readiness check for UPNEXT Careers (D-81). Sends GET requests only, never follows
 * a redirect without reporting it, never prints a secret (it reads no secret) and changes nothing.
 *
 *   node infrastructure/scripts/adsense-readiness.mjs --base-url https://upnext.co.zw --publisher pub-5550288003651205
 *   node infrastructure/scripts/adsense-readiness.mjs --base-url http://127.0.0.1:3000 --publisher pub-1234567890123456
 *
 * Options: --base-url URL (default https://upnext.co.zw), --publisher pub-<16 digits> (expected AdSense publisher; the
 * ownership checks are "unable to verify" without it), --timeout SECONDS (default 20), --json (machine-readable).
 * Behind an HTTP proxy run Node with NODE_USE_ENV_PROXY=1.
 *
 * Every line is PASS, FAIL, N/A (does not apply to this base address) or UNVERIFIED (could not be checked, for
 * example a network error). Exit status: 1 if any mandatory check FAILED, 2 if none failed but a mandatory check is
 * UNVERIFIED, 0 otherwise. A pass here is repository and server readiness only; approval is Google's decision.
 */
import process from "node:process";

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : fallback;
};
const BASE = opt("base-url", "https://upnext.co.zw").replace(/\/+$/, "");
const PUBLISHER = opt("publisher", "");
const TIMEOUT_MS = Number(opt("timeout", "20")) * 1000;
const JSON_OUT = args.includes("--json");
const UA = "UPNEXT-readiness/1.0 (+read-only check)";
const CERT_AUTHORITY = "f08c47fec0942fa0";
const PRIVATE_PATHS = ["/workspace", "/account", "/saved", "/dashboard", "/employer/", "/api/", "/sign-in", "/register"];

if (PUBLISHER && !/^pub-\d{16}$/.test(PUBLISHER)) {
  console.error("--publisher must look like pub-1234567890123456");
  process.exit(64);
}
let base;
try {
  base = new URL(BASE);
} catch {
  console.error(`--base-url is not an absolute address: ${BASE}`);
  process.exit(64);
}
const local = /^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(base.hostname);

const results = [];
const record = (status, id, message, mandatory = true) => results.push({ status, id, message, mandatory });
const pass = (id, m, mand) => record("PASS", id, m, mand);
const fail = (id, m, mand) => record("FAIL", id, m, mand);
const na = (id, m) => record("N/A", id, m, false);
const unverified = (id, m, mand) => record("UNVERIFIED", id, m, mand);

/** GET without following redirects; never throws. */
async function get(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { redirect: "manual", signal: controller.signal, headers: { "User-Agent": UA } });
    const body = await res.text();
    return { ok: true, status: res.status, headers: res.headers, body };
  } catch (error) {
    return { ok: false, error: error?.name === "AbortError" ? `timed out after ${TIMEOUT_MS / 1000}s` : String(error?.cause?.code ?? error?.message ?? error) };
  } finally {
    clearTimeout(timer);
  }
}

const robotsMeta = (html) =>
  [...html.matchAll(/<meta\s+[^>]*name="robots"[^>]*>/gi)].map((m) => (m[0].match(/content="([^"]*)"/i) ?? [])[1] ?? "").join(",");
const canonicalOf = (html) => (html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i) ?? [])[1];
const titleOf = (html) => (html.match(/<title>([^<]*)<\/title>/i) ?? [])[1]?.trim();
const visibleTextLength = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[#a-z0-9]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim().length;
const adCode = (html) => /adsbygoogle\.js|pagead2\.googlesyndication\.com|<ins[^>]+class="adsbygoogle/i.test(html);

/** A public content page: 200, HTML, a title, its own canonical on the base origin, no noindex unless expected. */
async function checkPage(id, path, { allowNoindex = false, minText = 0, mandatory = true } = {}) {
  const r = await get(`${BASE}${path}`);
  if (!r.ok) return unverified(id, `${path}: ${r.error}`, mandatory), null;
  if (r.status >= 300 && r.status < 400)
    return fail(id, `${path} redirects (${r.status}) to ${r.headers.get("location")}; a public page must answer itself`, mandatory), null;
  if (r.status !== 200) return fail(id, `${path} answers ${r.status}`, mandatory), null;
  const problems = [];
  if (!(r.headers.get("content-type") ?? "").includes("text/html")) problems.push("not HTML");
  if (!titleOf(r.body)) problems.push("no <title>");
  const canonical = canonicalOf(r.body);
  if (!canonical) problems.push("no rel=canonical");
  else if (!canonical.startsWith(`${base.origin}/`) && canonical !== base.origin) problems.push(`canonical on another host (${canonical})`);
  const robots = robotsMeta(r.body);
  const xRobots = r.headers.get("x-robots-tag") ?? "";
  if (/noindex/i.test(`${robots},${xRobots}`) && !allowNoindex) problems.push("noindex");
  if (/sign-in|log in to continue/i.test(titleOf(r.body) ?? "")) problems.push("looks like a sign-in page");
  const text = visibleTextLength(r.body);
  if (text < minText) problems.push(`only ${text} characters of visible text`);
  if (problems.length) fail(id, `${path}: ${problems.join("; ")}`, mandatory);
  else pass(id, `${path}: 200, canonical ${canonical}${/noindex/i.test(robots) ? " (noindex by design)" : ""}, ${text} characters`, mandatory);
  return r;
}

async function main() {
  // --- transport: https, redirects, canonical host -------------------------------------------------------------
  if (base.protocol === "https:") {
    const http = await get(`http://${base.host}/`);
    if (!http.ok) unverified("https-redirect", `http://${base.host}/: ${http.error}`);
    else if ([301, 308].includes(http.status) && (http.headers.get("location") ?? "").startsWith(`https://${base.host}`))
      pass("https-redirect", `http://${base.host}/ → ${http.status} ${http.headers.get("location")}`);
    else fail("https-redirect", `http://${base.host}/ answers ${http.status} ${http.headers.get("location") ?? ""}`);
    if (!base.hostname.startsWith("www.")) {
      const www = await get(`https://www.${base.host}/`);
      if (!www.ok) unverified("www-redirect", `https://www.${base.host}/: ${www.error}`, false);
      else if ([301, 308].includes(www.status) && (www.headers.get("location") ?? "").startsWith(base.origin))
        pass("www-redirect", `www answers ${www.status} → ${www.headers.get("location")}`, false);
      else fail("www-redirect", `https://www.${base.host}/ answers ${www.status} ${www.headers.get("location") ?? ""}`, false);
    }
  } else {
    na("https-redirect", `${base.origin} is not https (local or staging check)`);
  }

  // --- home page, ownership meta tag, advertising off ----------------------------------------------------------
  const home = await checkPage("home", "/", { minText: 300 });
  if (home) {
    const meta = (home.body.match(/<meta\s+name="google-adsense-account"\s+content="([^"]*)"/i) ?? [])[1];
    if (!PUBLISHER) unverified("ownership-meta", "no --publisher given: cannot compare the meta tag");
    else if (meta === `ca-${PUBLISHER}`) pass("ownership-meta", `google-adsense-account = ${meta}`);
    else fail("ownership-meta", meta ? `google-adsense-account is ${meta}, expected ca-${PUBLISHER}` : "no google-adsense-account meta tag on /");
    if (adCode(home.body)) fail("ads-off-home", "home page carries Google advertising code; serving must stay off");
    else pass("ads-off-home", "no Google advertising script or ad unit on /");
    const csp = home.headers.get("content-security-policy") ?? "";
    if (!csp) fail("security-csp", "no Content-Security-Policy header on /");
    else if (/googlesyndication|doubleclick/.test(csp)) fail("security-csp", "CSP on / allows Google advertising hosts");
    else pass("security-csp", "strict CSP on / (no advertising hosts)");
    if ((home.headers.get("x-content-type-options") ?? "").toLowerCase() === "nosniff") pass("security-nosniff", "X-Content-Type-Options: nosniff", false);
    else fail("security-nosniff", "X-Content-Type-Options: nosniff missing", false);
    if (base.protocol === "https:") {
      if (/max-age=\d+/.test(home.headers.get("strict-transport-security") ?? "")) pass("security-hsts", "HSTS present");
      else fail("security-hsts", "Strict-Transport-Security missing on https");
    } else na("security-hsts", "not https");
    if (/localhost|127\.0\.0\.1/.test(canonicalOf(home.body) ?? "") && !local) fail("canonical-host", "home canonical points at a local host");
  }

  // --- ads.txt ---------------------------------------------------------------------------------------------------
  const ads = await get(`${BASE}/ads.txt`);
  if (!ads.ok) unverified("ads-txt", `/ads.txt: ${ads.error}`);
  else if (ads.status !== 200) fail("ads-txt", `/ads.txt answers ${ads.status}${ads.headers.get("location") ? ` → ${ads.headers.get("location")}` : ""}`);
  else {
    const problems = [];
    if (!(ads.headers.get("content-type") ?? "").startsWith("text/plain")) problems.push(`content type ${ads.headers.get("content-type")}`);
    if (/<html|<body|<!doctype/i.test(ads.body)) problems.push("contains HTML");
    const lines = ads.body.split(/\r?\n/).map((l) => l.replace(/#.*/, "").trim()).filter(Boolean);
    const google = lines.filter((l) => /^google\.com\s*,/i.test(l));
    const norm = (l) => l.split(",").map((p) => p.trim().toLowerCase()).join(", ");
    if (new Set(google.map(norm)).size !== google.length) problems.push("duplicate google.com lines");
    if (PUBLISHER) {
      const expected = `google.com, ${PUBLISHER}, direct, ${CERT_AUTHORITY}`;
      if (!google.map(norm).includes(expected)) problems.push(`no line "google.com, ${PUBLISHER}, DIRECT, ${CERT_AUTHORITY}"`);
    }
    if (problems.length) fail("ads-txt", `/ads.txt: ${problems.join("; ")}`);
    else if (!PUBLISHER) unverified("ads-txt", `/ads.txt answers 200 text/plain with ${google.length} google.com line(s); no --publisher to compare`);
    else pass("ads-txt", `/ads.txt: 200 text/plain, exactly the authorised line for ${PUBLISHER}`);
  }

  // --- robots.txt ------------------------------------------------------------------------------------------------
  const robots = await get(`${BASE}/robots.txt`);
  if (!robots.ok) unverified("robots", `/robots.txt: ${robots.error}`);
  else if (robots.status !== 200) fail("robots", `/robots.txt answers ${robots.status}`);
  else {
    const problems = [];
    const groups = robots.body.split(/\n(?=user-agent:)/i);
    const star = groups.find((g) => /user-agent:\s*\*/i.test(g)) ?? "";
    if (/^disallow:\s*\/\s*$/im.test(star)) problems.push("Disallow: / for every crawler");
    if (/user-agent:\s*(mediapartners-google|googlebot)[\s\S]*?^disallow:\s*\/\s*$/im.test(robots.body)) problems.push("Google crawler blocked");
    for (const asset of ["/_next/", "/static/"]) if (new RegExp(`^disallow:\\s*${asset}`, "im").test(star)) problems.push(`assets ${asset} blocked`);
    const sitemapLine = (robots.body.match(/^sitemap:\s*(\S+)/im) ?? [])[1];
    if (!sitemapLine) problems.push("no Sitemap line");
    else if (!sitemapLine.startsWith(base.origin)) problems.push(`Sitemap on another host (${sitemapLine})`);
    if (problems.length) fail("robots", `/robots.txt: ${problems.join("; ")}`);
    else pass("robots", `/robots.txt: 200, crawling allowed, Sitemap ${sitemapLine}`);
  }

  // --- sitemap ---------------------------------------------------------------------------------------------------
  const sitemap = await get(`${BASE}/sitemap.xml`);
  let locs = [];
  if (!sitemap.ok) unverified("sitemap", `/sitemap.xml: ${sitemap.error}`);
  else if (sitemap.status !== 200) fail("sitemap", `/sitemap.xml answers ${sitemap.status}`);
  else {
    locs = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
    const foreign = locs.filter((l) => !l.startsWith(`${base.origin}/`) && l !== base.origin);
    const privateOnes = locs.filter((l) => PRIVATE_PATHS.some((p) => new URL(l, base).pathname.startsWith(p)));
    const problems = [];
    if (!/<urlset/i.test(sitemap.body)) problems.push("not a urlset");
    if (locs.length === 0) problems.push("no addresses");
    if (foreign.length) problems.push(`${foreign.length} address(es) on another host, e.g. ${foreign[0]}`);
    if (privateOnes.length) problems.push(`private or functional pages listed, e.g. ${privateOnes[0]}`);
    if (new Set(locs).size !== locs.length) problems.push("duplicate addresses");
    if (problems.length) fail("sitemap", `/sitemap.xml: ${problems.join("; ")}`);
    else pass("sitemap", `/sitemap.xml: ${locs.length} canonical addresses on ${base.origin}`);
  }

  // --- policy and trust pages -----------------------------------------------------------------------------------
  for (const path of ["/about", "/contact"]) await checkPage(`page${path.replace("/", "-")}`, path, { minText: 200 });
  for (const path of ["/privacy", "/terms"]) await checkPage(`page${path.replace("/", "-")}`, path, { minText: 1000, allowNoindex: true });

  // --- representative content -----------------------------------------------------------------------------------
  await checkPage("page-opportunities", "/opportunities", { minText: 300 });
  await checkPage("page-guides", "/guides", { minText: 300 });
  const guide = locs.map((l) => new URL(l).pathname).find((p) => /^\/guides\/[^/]+$/.test(p)) ?? "/guides/apply-safely-and-avoid-scams";
  const guidePage = await checkPage("page-guide", guide, { minText: 2000 });
  if (guidePage && adCode(guidePage.body)) fail("ads-off-guide", `${guide} carries Google advertising code`);
  else if (guidePage) pass("ads-off-guide", `${guide}: no advertising code`);
  const listing = locs.map((l) => new URL(l).pathname).find((p) => /^\/opportunities\/[^/]+$/.test(p));
  if (!listing) unverified("page-listing", "no opportunity address in the sitemap to sample", false);
  else {
    const page = await checkPage("page-listing", listing, { minText: 300, mandatory: false });
    if (page && adCode(page.body)) fail("ads-off-listing", `${listing} carries Google advertising code`);
    else if (page) pass("ads-off-listing", `${listing}: no advertising code`);
  }

  // --- report -----------------------------------------------------------------------------------------------------
  const failed = results.filter((r) => r.mandatory && r.status === "FAIL");
  const unknown = results.filter((r) => r.mandatory && r.status === "UNVERIFIED");
  if (JSON_OUT) console.log(JSON.stringify({ base: base.origin, results }, null, 2));
  else {
    for (const r of results) console.log(`${r.status.padEnd(10)} ${r.mandatory ? "" : "(optional) "}${r.id}: ${r.message}`);
    const count = (s) => results.filter((r) => r.status === s).length;
    console.log(`\n${base.origin}: ${count("PASS")} passed, ${count("FAIL")} failed, ${count("N/A")} not applicable, ${count("UNVERIFIED")} unable to verify`);
  }
  process.exit(failed.length ? 1 : unknown.length ? 2 : 0);
}

main().catch((error) => {
  console.error(`readiness check crashed: ${error?.stack ?? error}`);
  process.exit(70);
});
