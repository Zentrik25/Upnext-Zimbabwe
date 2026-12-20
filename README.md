# UPNEXT Careers (development name: NextJob Zimbabwe)

> Jobs, internships, graduate programmes, scholarships, tenders and grants in Zimbabwe. Website: https://upnext.co.zw (publicly reachable: read-only checks on 2026-12-20 found it serving, see `docs/engineering/ADSENSE_REMEDIATION_REPORT.md`; which commit is deployed cannot be determined from public responses). Internal identifiers (`UPNEXT_*` variables, repository, Compose projects) keep their spelling on purpose (D-42). E-mail goes through Resend once configured and verified (D-34): see `docs/engineering/RESEND_INTEGRATION.md`, `DOMAIN_AND_DNS_SETUP.md`, `EMAIL_DELIVERY_VERIFICATION.md`. Production settings template: `infrastructure/compose/production.env.example`.

Zimbabwe-first opportunity discovery: jobs, internships, graduate programmes, scholarships, tenders and grants.

**Status (verified 2026-12-20):** the site at https://upnext.co.zw is publicly reachable and serves the public catalogue, guides, Career Insights and policy pages. Releases are manual from the server (`infrastructure/deploy/release.sh`, rollback `rollback.sh`); CI (`.github/workflows/ci.yml`) has no deployment job, so pushing a branch deploys nothing. Phase history and the current stage are in `CLAUDE.md` and `docs/governance/DECISION_REGISTER.md` (source of truth for decisions); launch blockers in `docs/governance/LAUNCH_BLOCKERS.md`. Advertising is off: AdSense serving is locked off in code during the remediation (D-81, DRAFT); the site carries only the ownership meta tag and `/ads.txt` (`docs/engineering/ADSENSE_SITE_VERIFICATION.md`). Nothing touches The Granite Post or the existing Traefik/Nginx.

## Repository layout
| Path | Contents |
|---|---|
| `apps/web` | Next.js 16 + TypeScript + Tailwind CSS 4 (design tokens, UI primitives, tests) |
| `apps/api` | Django 6.1 + Django REST Framework modular monolith on PostgreSQL 18 |
| `infrastructure/compose` | local Docker Compose stack (dev and production-mode override) |
| `docs/` | product, design, engineering documentation, ADRs, governance, Phase reports |
| `reference/approved-flat.html` | the approved visual reference — never edited |
| `tools/` | documentation-consistency check, traceability generator, secret scan |
| `.github/` | CI workflow and Dependabot configuration |

## Quick start
See **`docs/engineering/LOCAL_DEVELOPMENT.md`**. In short: copy `infrastructure/compose/.env.example` to `.env`, fill in random secrets, run `docker compose up --build -d` in `infrastructure/compose`, open http://localhost:8080/.

## Pinned versions
Python 3.14.8 · Django 6.1.4 · DRF 3.18.3 · psycopg 3.3.6 · PostgreSQL 18.6 · Node.js 24.22.0 · Next.js 16.4.6 · React 19.3.1 — from `apps/api/requirements/runtime.txt`, `apps/web/package.json` and the CI workflow (2026-12-20); the original verification is in `docs/engineering/PHASE1_VERSION_VERIFICATION.md`.

## Checks
Web (`apps/web`, Node 24): `npm ci --ignore-scripts`, `npm run lint`, `npm run typecheck`, `npm run format:check`, `npm run tokens:check`, `npm test`, `npm run build`. API (`apps/api`, Python 3.14, PostgreSQL): `ruff check .`, `ruff format --check .`, `mypy .`, `python manage.py makemigrations --check --dry-run`, `python -m pytest`, `pip-audit --require-hashes -r requirements/runtime.txt`. Read-only AdSense readiness check of any deployment: `node infrastructure/scripts/adsense-readiness.mjs --base-url https://upnext.co.zw --publisher pub-5550288003651205` (exit 0 pass, 1 a mandatory check failed, 2 could not verify). Read-only listing quality report: `python manage.py listing_quality_report [--only-problems] [--json]`.

## Ground rules (see `CLAUDE.md`)
Documents are the source of truth; open decisions are never defaulted; the approved design and tokens are preserved (D-73 public design; D-45 for the workspace and employer dashboard) (accessibility corrections are limited to the documented deviations); editorial separation of duties is enforced on the backend; no secrets in Git; no deployment without explicit approval.
