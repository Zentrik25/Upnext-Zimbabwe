import type { OpportunityDetail } from "./catalog-types";
import { isOpen, plainText } from "./structured-data";

/**
 * Whether a single opportunity page carries enough of UPNEXT's own, checked publisher content to stand beside an
 * advertisement (D-81). Being open with some description is NOT enough: a short, unchecked or closed listing is a
 * recruitment notice, not publisher content, and Google's policies do not allow ads on pages without substantial
 * content. This is UPNEXT's internal editorial floor, deliberately strict; it is not a number published by Google.
 *
 * Every rule uses fields the public API already returns, so no schema change is needed:
 *  - open: published and before its deadline (a closed, expired or withdrawn listing never carries an ad);
 *  - checked: an editor recorded a verification label under the verification standard (D-75). "Not verified" never
 *    qualifies, nor a listing marked verified before the standard and still waiting to be checked again. A label
 *    means the source was checked (or the issuer confirmed it), as the label itself says; this rule does not turn one
 *    into the other;
 *  - substantial: the description and the qualifications together hold at least AD_MIN_LISTING_TEXT characters of
 *    text, so a one-paragraph notice or a listing that is only a link to the issuer never qualifies.
 */
export const AD_MIN_LISTING_TEXT = 600;

export type AdIneligibility = "not-open" | "not-verified" | "reverification-pending" | "thin-content";

export type ListingForAds = Pick<
  OpportunityDetail,
  "status" | "deadline" | "verification" | "description_html" | "requirements_html"
>;

/** Characters a reader actually sees: tags dropped, any character reference left over counted as nothing. */
const readableLength = (html: string | null): number =>
  plainText((html ?? "").replace(/&[#a-z0-9]+;/gi, " "), 20000).length;

/** The reasons a listing may not carry an advertisement; an empty list means it may. */
export function adIneligibility(listing: ListingForAds): AdIneligibility[] {
  const reasons: AdIneligibility[] = [];
  if (!isOpen(listing)) reasons.push("not-open");
  if (listing.verification.level === "not_verified") reasons.push("not-verified");
  else if (listing.verification.reverification_pending) reasons.push("reverification-pending");
  if (
    readableLength(listing.description_html) + readableLength(listing.requirements_html) <
    AD_MIN_LISTING_TEXT
  )
    reasons.push("thin-content");
  return reasons;
}

export const listingMayShowAds = (listing: ListingForAds): boolean => adIneligibility(listing).length === 0;
