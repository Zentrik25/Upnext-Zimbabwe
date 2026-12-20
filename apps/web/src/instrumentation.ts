/**
 * Runs once when the Next.js server starts (Next.js instrumentation hook). It only reports configuration problems to
 * the server log so an operator sees them in `docker compose logs web`; it never stops the site, changes behaviour or
 * prints a configured value. A missing or malformed AdSense publisher id leaves the site working without the
 * ownership tag and /ads.txt (lib/adsense.ts); see lib/production-config.ts for the base-address checks.
 */
export async function register(): Promise<void> {
  if (process.env.NEXT_RUNTIME !== "nodejs" || process.env.UPNEXT_ENVIRONMENT !== "production") return;
  const { productionConfigProblems } = await import("@/lib/production-config");
  for (const problem of productionConfigProblems()) console.warn(`[upnext] configuration: ${problem}`);
}
