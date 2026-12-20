import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
const headerValues: Record<string, string> = {};
vi.mock("next/headers", () => ({ headers: async () => ({ get: (k: string) => headerValues[k] ?? null }) }));

import { AdSlot } from "@/components/ads/ad-slot";

const LEGACY_LIVE = {
  UPNEXT_ADSENSE_CLIENT: "ca-pub-1234567890123456", // syntactically valid TEST value
  UPNEXT_ADSENSE_MODE: "live",
  UPNEXT_ADSENSE_SLOT_JOB_DETAIL: "1234567890",
  UPNEXT_ADSENSE_SLOT_GUIDE: "1234567890",
};

afterEach(() => {
  vi.unstubAllEnvs();
  for (const k of Object.keys(headerValues)) delete headerValues[k];
});

describe("advertising serving is locked off during remediation", () => {
  it("renders no ad unit even when the legacy live settings recorded in D-77 are still present", async () => {
    for (const [k, v] of Object.entries(LEGACY_LIVE)) vi.stubEnv(k, v);
    headerValues["x-pathname"] = "/guides/apply-safely-and-avoid-scams";
    expect(await AdSlot({ placement: "guide" })).toBeNull();
  });
});

import {
  AD_MIN_LISTING_TEXT,
  adIneligibility,
  listingMayShowAds,
  type ListingForAds,
} from "@/lib/ad-eligibility";
import { AD_SERVING_LOCKED, adsCspExtra, adsenseConfigProblems, effectiveAdsenseMode } from "@/lib/adsense";
import { isAdEligiblePath } from "@/lib/ad-rules";
import { privacyFor } from "@/content/legal/privacy";

const longText = `<p>${"Responsible for planning, reporting and supervising field teams across the province. ".repeat(10)}</p>`;
const good: ListingForAds = {
  status: "published",
  deadline: { at: "2099-01-31T21:59:59Z", timezone: "Africa/Harare", is_date_only: true, state: "open" },
  verification: { level: "source_checked", checked_at: "2026-12-01T08:00:00Z" },
  description_html: longText,
  requirements_html: null,
};

describe("the serving lock is the effective mode for every serving decision", () => {
  it("is on in this release", () => expect(AD_SERVING_LOCKED).toBe(true));
  it("reports off for every configured mode, so the privacy page never claims scripts or ads", () => {
    for (const mode of ["off", "verify", "live", "LIVE", undefined])
      expect(
        effectiveAdsenseMode({
          UPNEXT_ADSENSE_CLIENT: LEGACY_LIVE.UPNEXT_ADSENSE_CLIENT,
          UPNEXT_ADSENSE_MODE: mode,
        }),
      ).toBe("off");
    const status = privacyFor(effectiveAdsenseMode(LEGACY_LIVE)).sections.find((s) => s.id === "advertising");
    expect(JSON.stringify(status)).toContain("does **not** currently show advertisements");
  });
  it("leaves the strict CSP on every eligible page", () => {
    for (const path of ["/opportunities/a-job", "/guides/apply-safely-and-avoid-scams"])
      expect(adsCspExtra(path, isAdEligiblePath, LEGACY_LIVE)).toEqual({});
  });
});

describe("production configuration check for AdSense (never prints values)", () => {
  it("is clean for the intended remediation settings", () => {
    expect(
      adsenseConfigProblems({ UPNEXT_ADSENSE_CLIENT: "ca-pub-1234567890123456", UPNEXT_ADSENSE_MODE: "off" }),
    ).toEqual([]);
  });
  it("names a missing or malformed publisher id without echoing it", () => {
    expect(adsenseConfigProblems({})[0]).toMatch(/not set/);
    const malformed = adsenseConfigProblems({ UPNEXT_ADSENSE_CLIENT: "pub-5550288003651205" });
    expect(malformed[0]).toMatch(/malformed/);
    expect(malformed.join(" ")).not.toContain("5550288003651205");
  });
  it("flags an unknown mode and an ignored live mode", () => {
    const client = { UPNEXT_ADSENSE_CLIENT: "ca-pub-1234567890123456" };
    expect(adsenseConfigProblems({ ...client, UPNEXT_ADSENSE_MODE: "on" })[0]).toMatch(/unknown/);
    expect(adsenseConfigProblems({ ...client, UPNEXT_ADSENSE_MODE: "live" })[0]).toMatch(/ignored/);
  });
});

describe("a listing carries an ad only when it is open, checked and substantial (D-81)", () => {
  it("qualifies when every condition holds", () => {
    expect(adIneligibility(good)).toEqual([]);
    expect(listingMayShowAds(good)).toBe(true);
  });
  it("never on a closed, expired, past-deadline or withdrawn listing", () => {
    expect(adIneligibility({ ...good, status: "expired" })).toContain("not-open");
    expect(adIneligibility({ ...good, status: "withdrawn" })).toContain("not-open");
    expect(adIneligibility({ ...good, deadline: { ...good.deadline, state: "expired" } })).toContain(
      "not-open",
    );
  });
  it("never on an unverified listing, nor one still waiting to be re-checked under the standard", () => {
    expect(adIneligibility({ ...good, verification: { level: "not_verified", checked_at: null } })).toEqual([
      "not-verified",
    ]);
    expect(
      adIneligibility({
        ...good,
        verification: { level: "issuer_verified", checked_at: null, reverification_pending: true },
      }),
    ).toEqual(["reverification-pending"]);
    expect(
      listingMayShowAds({ ...good, verification: { level: "issuer_verified", checked_at: "2026-12-01" } }),
    ).toBe(true);
  });
  it("an open listing with a short or empty description is NOT substantial content", () => {
    expect(adIneligibility({ ...good, description_html: "" })).toEqual(["thin-content"]);
    expect(adIneligibility({ ...good, description_html: "<p>Apply on our website.</p>" })).toEqual([
      "thin-content",
    ]);
    // Markup and entities do not count as text.
    expect(adIneligibility({ ...good, description_html: `<p>${"<b></b>&nbsp;".repeat(400)}</p>` })).toEqual([
      "thin-content",
    ]);
    // Description and qualifications are counted together.
    const half = `<p>${"x".repeat(AD_MIN_LISTING_TEXT / 2)}</p>`;
    expect(adIneligibility({ ...good, description_html: half, requirements_html: half })).toEqual([]);
  });
  it("the job-detail slot re-checks the listing, so a page cannot pass an ineligible one through", async () => {
    headerValues["x-pathname"] = "/opportunities/a-job";
    expect(await AdSlot({ placement: "job-detail", listing: { ...good, description_html: "" } })).toBeNull();
  });
});

import { baseUrlProblems, productionConfigProblems } from "@/lib/production-config";

describe("production base address check", () => {
  it("accepts the production origin", () => {
    expect(baseUrlProblems({ UPNEXT_PUBLIC_BASE_URL: "https://upnext.co.zw" })).toEqual([]);
    expect(baseUrlProblems({ UPNEXT_PUBLIC_BASE_URL: "https://upnext.co.zw/" })).toEqual([]);
  });
  it("rejects a missing, local, plain-http or path-bearing origin", () => {
    expect(baseUrlProblems({})[0]).toMatch(/localhost/);
    expect(baseUrlProblems({ UPNEXT_PUBLIC_BASE_URL: "http://localhost:8080" })).toHaveLength(2);
    expect(baseUrlProblems({ UPNEXT_PUBLIC_BASE_URL: "http://upnext.co.zw" })).toEqual([
      "UPNEXT_PUBLIC_BASE_URL is not https",
    ]);
    expect(baseUrlProblems({ UPNEXT_PUBLIC_BASE_URL: "https://upnext.co.zw/jobs" })[0]).toMatch(
      /origin only/,
    );
    expect(baseUrlProblems({ UPNEXT_PUBLIC_BASE_URL: "not a url" })[0]).toMatch(/valid/);
  });
  it("the intended remediation configuration is clean", () => {
    expect(
      productionConfigProblems({
        UPNEXT_PUBLIC_BASE_URL: "https://upnext.co.zw",
        UPNEXT_ADSENSE_CLIENT: "ca-pub-1234567890123456",
        UPNEXT_ADSENSE_MODE: "off",
      }),
    ).toEqual([]);
  });
});
