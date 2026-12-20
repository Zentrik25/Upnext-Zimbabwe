# AdSense production-readiness remediation — progress report (D-81)

Status: **DRAFT, awaiting owner review.** Evidence-based record of the remediation ordered by the owner on 2026-12-20. Nothing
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

### 2.1 Live site (read-only, 2026-12-20 ~16:00 UTC)
Network access to `upnext.co.zw`, `www.upnext.co.zw`, `support.google.com` and `developers.google.com` was added
to this build environment for read-only checks (GET requests only; no form submitted, no sign-in, no Cloudflare or
authentication control bypassed). Evidence: `docs/adsense/evidence-2026-12-20-live/` and
`docs/adsense/screenshots/2026-12-20-production/`.

| Check | Result |
|---|---|
| Readiness checker (`readiness-live.txt`) | **19 passed, 0 failed, 2 unable to verify** (exit 2) |
| `https://upnext.co.zw/` | 200, HTML server-rendered, canonical `https://upnext.co.zw/`, HSTS, nosniff, `X-Frame-Options: DENY`, nonce CSP with no advertising hosts |
| Ownership meta tag | `<meta name="google-adsense-account" content="ca-pub-5550288003651205"/>` present |
| `/ads.txt` | 200 `text/plain`, exactly `google.com, pub-5550288003651205, DIRECT, f08c47fec0942fa0` |
| `/robots.txt`, `/sitemap.xml` | crawling allowed, sitemap on the canonical origin; 30 addresses (15 listings, 6 guides/insights, core pages), no private path |
| Advertising | no `adsbygoogle`, `pagead2` or `googlesyndication` on any fetched page; `/privacy` says advertising is not shown and no Google advertising script loads (the `off` text) |
| `/about`, `/contact`, `/privacy`, `/terms`, `/opportunities`, `/guides`, `/insights`, a guide, a listing | all 200 with canonicals on `https://upnext.co.zw`; `/privacy` and `/terms` are `noindex` by design until `UPNEXT_LEGAL_APPROVED=true` (B-02) |
| Googlebot / Mediapartners-Google user agents | `/` and `/ads.txt` answer 200 with the same content (a user-agent change does not prove access by Google's real crawlers; server logs were not available, so genuine crawler access via reverse DNS on `googlebot.com`/`google.com` is **unverified**) |
| Browser (Playwright, Chromium) | home, opportunities, a listing, insights, a guide, privacy at 1440 px and home at 390 px: 200, no horizontal overflow, no console errors |
| `http://upnext.co.zw/` → HTTPS, `https://www.upnext.co.zw/` | **unable to verify**: the build environment has no DNS and its proxy tunnels only HTTPS; `www` failed at the proxy (CONNECT 502), which cannot distinguish a missing DNS record from an upstream fault. The owner should check both from an ordinary connection |
| Deployed commit | **cannot be determined** from public responses (no build identifier is exposed). The live behaviour (metadata-only verification, `off` privacy text, no ad code) matches the intended remediation state, but this is not proof of a specific commit |

The README's "not live; nothing is deployed" was stale and has been corrected.

### 2.2 Live catalogue data (`live-listing-data-summary.txt`, public API, aggregates only)
15 published listings in the sitemap: **0** have a structured location (all use free-text locations), **0** have a
recorded source, **11** have no known deadline, **12** are Not verified and **3** are Verified but awaiting
re-verification (no check date or method recorded), **5** have under 600 visible characters. Consequences: no live
listing carries JobPosting markup (correct: `jobPostingFor` requires a structured place, Google requires a location),
so none is eligible for Google's job experience; and **no live listing meets the D-81 ad eligibility rule**. These are
editorial data gaps, not code defects; the fix is editorial (procedure in §7), not deletion.

### 2.3 Google documentation (read 2026-12-20; copies not committed)
Mandatory (stated as requirements by Google):
- **Own original content, compliant with the Program policies; applicant 18+; access to the site's HTML** (AdSense eligibility requirements, answer 9724).
- **No scraped or copyrighted content** (site readiness, answer 7299563); **no Google-served ads on screens with replicated content, without publisher content or with low-value content, under construction, or used for navigation/alerts** (Google Publisher Policies, answer 10502938 / 9335564).
- **No ads overlaying or adjacent to navigation or action items that may cause unintended interaction** (Publisher Policies).
- **Certified CMP integrated with the IAB TCF to serve personalised ads in the EEA, UK and Switzerland**; non-certified CMP traffic may get only non-personalised or limited ads (answer 13554116).
- **ads.txt at the root of the domain** (answer 7532444); Google notes changes can take days, up to a month for low-traffic sites.
- **Expired job postings must be expired** (past `validThrough`, 404/410, or JobPosting removed); failure can bring a manual action (JobPosting documentation).
- Search Essentials and spam policies (no scaled low-value content, no scraping, no misleading content).

Best practice (recommended, not stated as a requirement): clear, working navigation; layout that helps visitors find
what they need; moderated comments; unique, engaging content. **Google states no minimum traffic, article count,
word count or domain age, and none is assumed here.** The 600-character floor in §5 is an internal editorial rule.

## 3. Confirmed issues and changes

| # | Severity | Issue (evidence) | Root cause | Change | Tests | Status |
|---|---|---|---|---|---|---|
| A1 | **High** | With the settings D-77 records on the deployed service (`UPNEXT_ADSENSE_MODE=live`, slot ids), PR #83's lock was incomplete: `AdSlot` still rendered an ad unit, which on consent injects `adsbygoogle.js` through a nonced script that the CSP's `strict-dynamic` trusts. Reproduced by `ad-serving-lock.test.tsx` failing before the fix (`Expected: null, Received: <AdUnit …>`) | `ad-slot.tsx` used `adsenseMode()` (requested mode) while PR #83 changed only the CSP to `effectiveAdsenseMode()` | One `AD_SERVING_LOCKED` constant; `effectiveAdsenseMode` is `off` while locked; slot decision moved to pure `adSlotConfig` used by `AdSlot`; CSP uses the same | `ad-serving-lock.test.tsx`, `ads.test.tsx` | Fixed |
| A2 | Medium | Privacy page took `adsenseMode()`: with `verify` set it would say a Google script loads (no longer true after PR #83), with `live` that ads are shown | Same split between requested and effective mode | `privacy/page.tsx` uses `effectiveAdsenseMode()`; approved legal wording unchanged | `ad-serving-lock.test.tsx` | Fixed |
| A3 | Medium | An open listing with any non-empty description qualified for an ad (`isOpen && description_html`), including one-line notices and unverified listings | Rule checked presence, not substance or checking | `lib/ad-eligibility.ts`: open + verification label (not `not_verified`, not re-verification pending) + ≥ 600 visible characters of description and qualifications; page and slot both apply it | `ad-serving-lock.test.tsx`, `listing-merge.test.tsx` | Fixed |
| A4 | Low | Garbled comment in `proxy.ts` from PR #83 | Edit | Rewritten | — | Fixed |
| A5 | Low | Missing or local `UPNEXT_PUBLIC_BASE_URL` silently makes canonicals, sitemap and JSON-LD point at localhost; malformed AdSense values are silently ignored | No startup check on the web side | `lib/production-config.ts` + `instrumentation.ts`: warnings at start in production, never values, never blocking | `ad-serving-lock.test.tsx` | Fixed |
| A6 | **High** (CI red) | CI `pip-audit` failed on eleven Django 6.1.2 advisories (fixed in 6.1.3/6.1.4); pre-existing, surfaced by this branch's first CI run (50638930309) | Pin not updated | Django 6.1.4 with PyPI hashes in `runtime.in`, `runtime.txt`, `dev.txt` (`e32febc`) | Full API suite on 6.1.4: 1480 passed, 25 skipped; `pip-audit --require-hashes`: no known vulnerabilities; CI API job green (run 50642256145) | Fixed |
| A7 | Low | The secret scanner flagged Google's public ads.txt authority id `f08c47fec0942fa0` as a bare literal in the new readiness checker (commit `d65b096`, already pushed, history not rewritten) | False positive | Hash-keyed reviewed entry in `tools/secrets-allowlist.json` (`d6f4966`); **owner to confirm the review** | Scan of the working tree and this branch's commits: no secrets; CI secrets job green | Fixed, review pending |
| A8 | Medium | No reusable, read-only way to check a deployment's AdSense readiness | — | `infrastructure/scripts/adsense-readiness.mjs` (Node, no dependencies, GET only, timeouts, PASS/FAIL/N/A/UNVERIFIED, exit 1/2) and a CI step on the production-mode stack. The first CI run pointed it at `127.0.0.1` while the stack's origin is `localhost`, so it rightly failed every canonical; corrected | Local stack: 18 pass, 0 fail; wrong publisher → exit 1; unreachable → exit 2; live: 19 pass, 0 fail, 2 unverified | Fixed; CI re-run pending at the time of writing |
| A9 | Medium | No staff tool to find listings that fail the eligibility rule or have data gaps | — | `python manage.py listing_quality_report [--only-problems] [--json]`: read-only; past deadline, not verified, re-verification pending, thin, no source, no deadline, free webmail; never changes data | `tests/test_listing_quality.py` (7 tests) | Fixed |
| C1 | Medium | Original content: drafts for the editorial programme | — | Eight import-ready drafts, numbers 07 to 14 in `docs/editorial/drafts/` (application letter, interviews, references, offers and contracts, scam checklist, outside Harare, tracker and graduate planner, personal information); author "to be assigned", factual claims marked [VERIFY]; **not published** | `tools/check_docs.py` | Drafted, editorial review required |
| Q1 | Open question (owner) | A listing Verified before the current standard keeps a ticked "Verified" pill in the header and search results while it is being re-checked (3 live listings); the explanation appears only in "About this listing" | Owner decision D-75 ("the public page keeps the label but says it is being checked again") | **Not changed** (binding decision). Owner may wish to show a neutral "Being re-checked" pill instead | — | Open |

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

## 6. Test evidence (executed in this session)
| Suite | Command and environment | Result |
|---|---|---|
| Web | `npm run lint`, `typecheck`, `format:check`, `tokens:check`, `npm test`, `npm run build` on Node 24.22.0 | all exit 0; **715 passed / 47 files** (baseline 697 / 46); 1 pre-existing lint warning |
| API | ruff, ruff format, mypy, `makemigrations --check`, `migrate`, `pytest`, `spectacular --validate`, `pip-audit` in `python:3.14.8-slim-trixie` on PostgreSQL 18.6, Django 6.1.4 | all exit 0; **1480 passed, 25 skipped** (baseline 1473); no known vulnerabilities |
| Docs | `tools/check_docs.py`; `tools/traceability/generate.py` (no diff) | exit 0 |
| Secrets | `tools/scan-secrets.sh` restricted to the working tree and this branch's commits (the full history scan exceeded 10 minutes locally; CI runs it in full) | no secrets |
| Regression shown before the fix | `ad-serving-lock.test.tsx` with the legacy `live` settings | failed before (`Received: <AdUnit …>`), passes after |
| Local production-mode stack | Next standalone + Django + Nginx on :8080 with test AdSense values including `live` | readiness 18 pass / 0 fail; crawl of 250 pages: no broken links, no duplicate titles, deliberate noindex only; Playwright at 320–1920 px: no overflow, no axe WCAG 2.2 AA violations at 390/1440, no ad code |
| CI run 50642256145 (`d6f4966`) | GitHub Actions | API, web, docs, secrets, TLS rehearsal, production Compose: **success**; end-to-end: **failure only at the new readiness step** (A8 host mismatch, corrected) |

## 7. Procedure for defective listings (no deletion)
1. Run `python manage.py listing_quality_report --only-problems` on production (read-only).
2. For each finding an editor opens the listing in `/workspace`: add the original source and the date it was seen; set structured locations; record the deadline when the source states one; complete the description from the source in UPNEXT's own words.
3. Verify through the existing workflow (a second person; D-18/D-22). Re-verification-pending listings get a check with method and date, or are moved to Not verified. Source checking is never recorded as issuer confirmation.
4. Listings that cannot be confirmed and have no source: withdraw through the workflow (audited, link kept, no JobPosting, no ads). Duplicates: `workflow.merge_duplicate` (D-79). Nothing is deleted.

## 8. Outstanding external dependencies and blockers
| Item | Status | Who |
|---|---|---|
| Rejection category | **Unknown**: the e-mail does not state it; AdSense → Sites → upnext.co.zw shows the reason. No dashboard access from this environment | Owner |
| Production environment | Live behaviour already matches `off`; confirm the web service sets the values in §4, removes `live`/slot ids recorded by D-77, and logs no `[upnext] configuration` warning after the next release | Owner (release) |
| Deployment of this branch | **Not deployed.** Needs owner approval; `release.sh` on the server, rollback `rollback.sh` | Owner |
| Integration into `claude/new-session-t9v0fd` | **Not done**: this branch contains owner PR #83, which is open and under the owner's control; merging needs owner approval and green CI | Owner |
| Listing data (§2.2, §7) | 15 of 15 live listings without source and structured location; 0 ad-eligible | Editors |
| Original content | 14 drafts in `docs/editorial/drafts/` (8 new); none published; facts marked [VERIFY]; authors to be assigned | Editors |
| Legal (B-02, F-1…F-10, L-1…L-13) | `UPNEXT_LEGAL_APPROVED` stays false; qualified review outstanding; no company detail invented | Owner / counsel |
| Certified CMP (AS-B06) | Required before personalised ads in the EEA/UK/Switzerland | Owner |
| `http→https` and `www` | Unable to verify from this environment | Owner |
| Genuine Googlebot access | Needs server logs with reverse-DNS verification | Owner |
| Secret allowlist entry (A7) | Owner confirmation | Owner |
| New AdSense review | **Not requested**; only after the content and data work above, with owner authorisation. Approval remains Google's decision | Owner |
