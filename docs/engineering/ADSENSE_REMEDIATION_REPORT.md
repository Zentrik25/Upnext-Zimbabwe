# AdSense production-readiness remediation — progress report (D-81)

Status: **DRAFT, in progress.** Evidence-based record of the remediation ordered by the owner on 2026-12-20. Nothing
here is deployed, no advertising is switched on and no AdSense review has been requested. Google's approval is not
claimed and cannot be predicted from repository work.

## 1. Baseline (verified 2026-12-20)

| Item | Evidence |
|---|---|
| Default branch | `claude/new-session-t9v0fd` (GitHub API `default_branch`) at `356bd6c` (merge of PR #79, D-80) |
| In-progress owner work | PR #83 `fix/adsense-production-readiness` (owner-authored, opened 2026-12-20 13:52 UTC): `defe63c` metadata-only verification, 16-digit publisher id, strict CSP; `f346197` Next.js 16.4.2 → 16.4.6 and semver advisories. This remediation builds on it, not beside it |
| Remediation branch | `claude/determined-feynman-39yujd` (the branch this session may push), started at `f346197` |
| Deployment from Git | `.github/workflows/ci.yml` has no deployment job; pushing a branch runs CI only. Releases are manual (`infrastructure/deploy/release.sh` on the server) |
| Actual versions | Next.js 16.4.6 (after PR #83), React 19.3.1, TypeScript per `package.json`; Django **6.1.2** (README said 5.2.18), DRF 3.18.3, psycopg 3.3.6, Python 3.14.8, Node 24.22.0, PostgreSQL 18.6 (CI) |
| Web baseline | `npm run lint` 0 (1 pre-existing warning), `typecheck` 0, `format:check` 0, `tokens:check` 0, `npm test` **697 passed / 46 files**, `npm run build` 0 — Node 24.22.0 |
| API baseline | Python 3.14.8 container, PostgreSQL 18.6: `ruff check` 0, `ruff format --check` 0, `mypy` 0, `makemigrations --check` 0, `migrate` 0, `pytest` **1473 passed, 25 skipped** (coverage gate met), `spectacular --validate` 0 |

## 2. Live site and Google documentation

Not reachable from this build environment: the session's network policy refuses `upnext.co.zw`,
`www.upnext.co.zw`, `support.google.com` and `developers.google.com` (proxy answer 403 "no rule allows this host";
`http://upnext.co.zw` did not resolve inside the sandbox). **No claim about the live site's current state is made from
this session**; the repository's earlier live evidence is in `docs/adsense/` (2026-11-14 and 2026-11-16) and shows the
site deployed and serving `/ads.txt` with `google.com, pub-5550288003651205, DIRECT, f08c47fec0942fa0`. The README's
"not live; nothing is deployed" is therefore stale. See §6 for what the owner must check.

## 3. Confirmed issues and changes

| # | Severity | Issue (evidence) | Root cause | Change | Tests | Status |
|---|---|---|---|---|---|---|
| A1 | **High** | With the settings D-77 records on the deployed service (`UPNEXT_ADSENSE_MODE=live`, slot ids), PR #83's lock was incomplete: `AdSlot` still rendered an ad unit, which on consent injects `adsbygoogle.js` through a nonced script that the CSP's `strict-dynamic` trusts. Reproduced by `ad-serving-lock.test.tsx` failing before the fix (`Expected: null, Received: <AdUnit …>`) | `ad-slot.tsx` used `adsenseMode()` (requested mode) while PR #83 changed only the CSP to `effectiveAdsenseMode()` | One `AD_SERVING_LOCKED` constant; `effectiveAdsenseMode` is `off` while locked; slot decision moved to pure `adSlotConfig` used by `AdSlot`; CSP uses the same | `ad-serving-lock.test.tsx`, `ads.test.tsx` | Fixed |
| A2 | Medium | Privacy page took `adsenseMode()`: with `verify` set it would say a Google script loads (no longer true after PR #83), with `live` that ads are shown | Same split between requested and effective mode | `privacy/page.tsx` uses `effectiveAdsenseMode()`; approved legal wording unchanged | `ad-serving-lock.test.tsx` | Fixed |
| A3 | Medium | An open listing with any non-empty description qualified for an ad (`isOpen && description_html`), including one-line notices and unverified listings | Rule checked presence, not substance or checking | `lib/ad-eligibility.ts`: open + verification label (not `not_verified`, not re-verification pending) + ≥ 600 visible characters of description and qualifications; page and slot both apply it | `ad-serving-lock.test.tsx`, `listing-merge.test.tsx` | Fixed |
| A4 | Low | Garbled comment in `proxy.ts` from PR #83 | Edit | Rewritten | — | Fixed |
| A5 | Low | Missing or local `UPNEXT_PUBLIC_BASE_URL` silently makes canonicals, sitemap and JSON-LD point at localhost; malformed AdSense values are silently ignored | No startup check on the web side | `lib/production-config.ts` + `instrumentation.ts`: warnings at start in production, never values, never blocking | `ad-serving-lock.test.tsx` | Fixed |

## 4. Production configuration (web service, outside Git)

```
UPNEXT_PUBLIC_BASE_URL=https://upnext.co.zw
UPNEXT_ENVIRONMENT=production
UPNEXT_ADSENSE_CLIENT=ca-pub-5550288003651205
UPNEXT_ADSENSE_MODE=off
UPNEXT_ADSENSE_SLOT_JOB_DETAIL=
UPNEXT_ADSENSE_SLOT_GUIDE=
```

`off` serves the ownership meta tag and `/ads.txt` and nothing else. Any other mode is ignored for serving while the
lock is on and is reported in the web log at start.

## 5. Content eligibility rule (job pages)

See `apps/web/src/lib/ad-eligibility.ts`. A job page may carry an advertisement only when all hold: published and before
its deadline; an editorial verification label (Source checked or Verified with the issuer) that is not awaiting
re-verification; at least 600 visible characters of description and qualifications. Source checking and issuer
confirmation stay distinct: the rule accepts either label and never relabels one as the other. Guides keep the
allow-list rule. Nothing serves while the lock is on.

## 6. Outstanding external dependencies

To be completed at the end of the remediation.
