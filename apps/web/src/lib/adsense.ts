/** Ownership is independent of serving. See docs/engineering/ADSENSE_SITE_VERIFICATION.md. */
export type AdMode = "off" | "verify" | "live";
export type AdPlacement = "job-detail" | "guide";

type Env = Record<string, string | undefined>;

const PUBLISHER_ID = /^ca-pub-\d{16}$/;
const SLOT_ID = /^\d{6,20}$/;

/** The AdSense publisher id (`ca-pub-…`) from the environment, or undefined when unset or malformed. */
export function adsenseClient(env: Env = process.env): string | undefined {
  const value = env.UPNEXT_ADSENSE_CLIENT?.trim();
  return value && PUBLISHER_ID.test(value) ? value : undefined;
}

/** Parse the requested mode for diagnostics. Never use it to authorise serving. */
export function adsenseMode(env: Env = process.env): AdMode {
  if (!adsenseClient(env)) return "off";
  const mode = env.UPNEXT_ADSENSE_MODE?.trim().toLowerCase();
  return mode === "verify" || mode === "live" ? mode : "off";
}

/**
 * Serving lock (owner instruction 2026-12-20, D-81): advertising stays OFF during the AdSense remediation. No certified
 * consent platform is integrated (AS-B06) and no new review is authorised, so no environment setting, including the
 * legacy `UPNEXT_ADSENSE_MODE=live` recorded in D-77, can load Google's advertising script, render an ad unit or widen
 * the Content-Security-Policy. Switching serving on is a reviewed code change, never a configuration change.
 * Ownership verification (the meta tag and /ads.txt) does not depend on this: it needs only UPNEXT_ADSENSE_CLIENT.
 */
export const AD_SERVING_LOCKED = true;

/**
 * What the site actually does, for every serving decision (slots, CSP, privacy text). While serving is locked this is
 * always `off`: a `verify` setting no longer loads a script either (verification is metadata only), so the privacy text
 * for `off` (no Google advertising script, no advertising cookie) is the true one.
 */
export function effectiveAdsenseMode(env: Env = process.env, locked: boolean = AD_SERVING_LOCKED): AdMode {
  return locked ? "off" : adsenseMode(env);
}

/** One line per configuration problem, for the production check; never prints the configured values. */
export function adsenseConfigProblems(env: Env = process.env): string[] {
  const problems: string[] = [];
  const raw = env.UPNEXT_ADSENSE_CLIENT?.trim();
  if (!raw) problems.push("UPNEXT_ADSENSE_CLIENT is not set: no ownership meta tag, /ads.txt answers 404");
  else if (!adsenseClient(env))
    problems.push(
      "UPNEXT_ADSENSE_CLIENT is malformed (expected ca-pub- followed by 16 digits): treated as unset",
    );
  const mode = env.UPNEXT_ADSENSE_MODE?.trim().toLowerCase();
  if (mode && mode !== "off" && mode !== "verify" && mode !== "live")
    problems.push(`UPNEXT_ADSENSE_MODE has an unknown value: treated as off`);
  if (mode === "live" && AD_SERVING_LOCKED)
    problems.push(
      "UPNEXT_ADSENSE_MODE=live is ignored: serving is locked off in this release (set it to off)",
    );
  return problems;
}

const SLOT_VARIABLE: Record<AdPlacement, string> = {
  "job-detail": "UPNEXT_ADSENSE_SLOT_JOB_DETAIL",
  guide: "UPNEXT_ADSENSE_SLOT_GUIDE",
};

/** The real ad-unit id for a placement, or undefined (the placement then renders nothing). */
export function adSlotId(placement: AdPlacement, env: Env = process.env): string | undefined {
  const value = env[SLOT_VARIABLE[placement]]?.trim();
  return value && SLOT_ID.test(value) ? value : undefined;
}

/**
 * The one line of /ads.txt that authorises Google to sell this site's advertising: Google's domain, the publisher id
 * WITHOUT the `ca-` prefix, the relationship, and Google's fixed certification-authority id (f08c47fec0942fa0, as
 * printed by AdSense; confirm it against the snippet in the owner's AdSense account before relying on it).
 */
export const adsTxtFor = (client: string): string =>
  `google.com, ${client.replace(/^ca-/, "")}, DIRECT, f08c47fec0942fa0\n`;

/**
 * The publisher id for Google's site-ownership meta tag (`<meta name="google-adsense-account" content="ca-pub-…">`),
 * or undefined. Present on every public page whenever the owner configured a well-formed UPNEXT_ADSENSE_CLIENT (the
 * same id /ads.txt publishes), in every mode: the tag is text, loads nothing from Google and needs no consent. Never on
 * the staff workspace or the employer dashboard.
 */
export function adsenseAccountMeta(pathname: string, env: Env = process.env): string | undefined {
  const internal =
    pathname.startsWith("/workspace") || pathname === "/employer" || pathname.startsWith("/employer/");
  return internal ? undefined : adsenseClient(env);
}

/**
 * The publisher and ad-unit ids an ad slot may use, or undefined when it must render nothing. Every condition must
 * hold: serving not locked, `live` mode, a well-formed publisher id, a real ad-unit id for this placement, and a
 * request path on the allow-list (ad-rules.ts). Pure, so the rules are tested with the lock both on and off.
 */
export function adSlotConfig(
  placement: AdPlacement,
  pathname: string,
  allowedOn: (placement: AdPlacement, pathname: string) => boolean,
  env: Env = process.env,
  locked: boolean = AD_SERVING_LOCKED,
): { client: string; slot: string } | undefined {
  if (effectiveAdsenseMode(env, locked) !== "live") return undefined;
  const client = adsenseClient(env);
  const slot = adSlotId(placement, env);
  if (!client || !slot || !allowedOn(placement, pathname)) return undefined;
  return { client, slot };
}

export const adsenseScriptSrc = (client: string): string =>
  `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`;

/**
 * Extra Content-Security-Policy sources, added by proxy.ts only in `live` mode and only for a path that may show an
 * ad (ad-rules.ts), so every other page keeps the strict policy. Google's published guidance; it must be confirmed
 * against real AdSense output before activation (ADSENSE_SITE_VERIFICATION.md). Ad creatives come from many hosts,
 * hence `https:` for images on those pages only.
 */
export function adsCspExtra(
  pathname: string,
  isEligiblePath: (pathname: string) => boolean,
  env: Env = process.env,
  locked: boolean = AD_SERVING_LOCKED,
): Record<string, string[]> {
  if (effectiveAdsenseMode(env, locked) !== "live" || !isEligiblePath(pathname)) return {};
  return {
    "script-src": [
      "https://pagead2.googlesyndication.com",
      "https://tpc.googlesyndication.com",
      "https://partner.googleadservices.com",
    ],
    "img-src": ["https:"],
    "frame-src": [
      "https://googleads.g.doubleclick.net",
      "https://tpc.googlesyndication.com",
      "https://www.google.com",
    ],
    "connect-src": ["https://pagead2.googlesyndication.com", "https://googleads.g.doubleclick.net"],
  };
}
