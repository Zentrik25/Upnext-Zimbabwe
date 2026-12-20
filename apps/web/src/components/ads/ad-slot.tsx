import { headers } from "next/headers";
import { adAllowedOn } from "@/lib/ad-rules";
import { listingMayShowAds, type ListingForAds } from "@/lib/ad-eligibility";
import { adSlotConfig } from "@/lib/adsense";
import { AdUnit } from "./ad-unit";

type Props = { placement: "guide" } | { placement: "job-detail"; listing: ListingForAds };

/**
 * A labelled advertising slot. Renders NOTHING unless serving is unlocked and live, the real publisher id and this
 * placement's real ad-unit id are configured, the request path is one where ads are allowed (ad-rules.ts) and, on a
 * job page, the listing itself qualifies as substantial checked content (ad-eligibility.ts). Every check runs here, on
 * the server, so a page that drops a slot in the wrong place or around the wrong listing still gets nothing.
 * Place it between content sections, never directly beside Apply, Save, Share, sign-in or navigation controls.
 */
export async function AdSlot(props: Props) {
  const pathname = (await headers()).get("x-pathname") ?? "";
  const config = adSlotConfig(props.placement, pathname, adAllowedOn);
  if (!config) return null;
  if (props.placement === "job-detail" && !listingMayShowAds(props.listing)) return null;
  return <AdUnit client={config.client} slot={config.slot} placement={props.placement} />;
}
