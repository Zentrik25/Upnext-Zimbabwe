import { adsenseConfigProblems } from "./adsense";

type Env = Record<string, string | undefined>;

/**
 * Problems with the public origin that would leak into canonical links, the sitemap and structured data. `site.ts`
 * falls back to localhost when UPNEXT_PUBLIC_BASE_URL is missing, which is right for development and CI but would make
 * every canonical address point at localhost in production.
 */
export function baseUrlProblems(env: Env = process.env): string[] {
  const raw = env.UPNEXT_PUBLIC_BASE_URL?.trim();
  if (!raw)
    return [
      "UPNEXT_PUBLIC_BASE_URL is not set: canonical links, the sitemap and structured data use localhost",
    ];
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return ["UPNEXT_PUBLIC_BASE_URL is not a valid absolute address"];
  }
  const problems: string[] = [];
  if (url.protocol !== "https:") problems.push("UPNEXT_PUBLIC_BASE_URL is not https");
  if (/^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(url.hostname) || url.hostname.endsWith(".local"))
    problems.push("UPNEXT_PUBLIC_BASE_URL points at a local host");
  if (url.pathname !== "/" || url.search || url.hash)
    problems.push("UPNEXT_PUBLIC_BASE_URL must be an origin only");
  return problems;
}

/** Every web-side production configuration problem, as plain sentences that never contain a configured value. */
export function productionConfigProblems(env: Env = process.env): string[] {
  return [...baseUrlProblems(env), ...adsenseConfigProblems(env)];
}
