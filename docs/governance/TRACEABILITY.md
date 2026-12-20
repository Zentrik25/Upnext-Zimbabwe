# Requirements traceability matrix — DRAFT

Status: DRAFT. Required by CLAUDE.md rule 3 before implementation. Maintained as requirements, screens, API operations or tests change. Every OpenAPI operation maps to at least one requirement; every test id below appears in the catalogue (checked when this file was generated on 2026-10-17). Tests are **planned, not yet written or run**; no result is claimed.

Sources: PR-xx = `docs/product/PRD.md`; spec = specification v1.0 (reconciled in `docs/phase0/SPEC_V1_RECONCILIATION.md`); D-xx / OQ-xx = `docs/governance/DECISION_REGISTER.md`. A requirement whose column shows an OQ id cannot be finalised until that question is decided.

## 1. Requirements → screens → API → tests

| Req | Requirement | Source | Screens | API operations | Planned tests | Open |
|---|---|---|---|---|---|---|
| R-01 | Public discovery needs no account: search, filter, browse categories | PR-01; spec §6; D-03 | SC-01, SC-02 | listOpportunities, listCategories, listLocations, listSectors | E2E-01, API-01, API-02, A11Y-01 | OQ-18, OQ-24 |
| R-02 | Opportunity detail shows title, organisation, category, location, source, verification, deadline state, external action; unknown fields are labelled unknown, never invented | PR-02; spec §10; PRODUCT content safety | SC-03 | getOpportunity | API-03, UT-01, E2E-02, VIS-02 | OQ-06, OQ-22 |
| R-03 | Stable, shareable canonical URLs by immutable slug; internal ids immutable | PR-02; D-13; ADR-0006 | SC-03 | getOpportunity | DB-01, DB-02, UT-02, E2E-03 | OQ-28 |
| R-04 | Account lifecycle: register, verify email, sign in/out, reset and change password, change email | PR-03; spec §7 | SC-04, SC-05, SC-06, SC-07, SC-11 | getCsrfToken, register, verifyEmail, resendVerification, login, logout, requestPasswordReset, confirmPasswordReset, changePassword, requestEmailChange, getMe, updateMe, listAuthProviders, startGoogleSignIn, googleSignInCallback, loginTwoStep, getTwoStep, startTwoStepSetup, confirmTwoStepSetup, disableTwoStep, replaceTwoStepRecoveryCodes | AUTH-01…AUTH-09, E2E-04, REG-01…REG-27 | OQ-03, OQ-04, OQ-17 |
| R-05 | Session management and account deletion/export request | PR-03; spec §7, §25 | SC-11 | listSessions, revokeSession, requestAccountDeletion, cancelAccountDeletion | AUTH-10, AUTH-11, IT-05, E2E-05 | OQ-09 |
| R-06 | Account status (pending, active, restricted, suspended, deactivated) enforced on the backend | spec §7 | SC-05, SC-11, SC-13 | login, getMe, changeUserStatus | AUTH-12, ADM-03 | OQ-15 |
| R-07 | Optional, private seeker profile (home city or province, highest qualification, experience, skills, industries, categories, employment types, preferred places, work arrangements): the owner can review, edit, reset preferences and delete it; never public, never visible to employers or staff (D-38) | PR-04; spec §8; D-38; ADR-0023 | SC-08, SC-11 | getProfile, updateProfile, deleteProfile, resetProfilePreferences, searchSkills | PRF-01…PRF-06, UT-03, API-04, E2E-06, SKR-01 | OQ-21 |
| R-08 | Rules-based For You (rules-v1): transparent, deterministic, explained by the signals that ranked it; open public listings only; missing data never excludes or counts as a match; no eligibility claims; useful for an incomplete profile (D-38) | PR-05; spec §12; D-15; D-38 | SC-09 | getForYou | FY-01…FY-06, UT-04, UT-05, API-05, E2E-07, SKR-02 | OQ-23 |
| R-09 | Save/unsave; saved list persists across sessions; shows open/expired/unavailable; unique per user and listing | PR-06; spec §13 | SC-03, SC-10 | saveOpportunity, unsaveOpportunity, listSaved | API-06, DB-03, SEC-03, E2E-08 | OQ-31 |
| R-10 | Editorial lifecycle: draft → in review → approved → published → expired/withdrawn/archived, with rejection reasons and history | PR-07; spec §15; EDITORIAL_WORKFLOW | SC-12 | createDraft, saveDraft, transitionOpportunity, getEditorialOpportunity, listEditorialOpportunities, getHistory, searchOrganisations, createOrganisation, updateOrganisation | WF-01…WF-15, E2E-09 | OQ-05, OQ-08, OQ-14 |
| R-11 | Separation of duties: nobody approves or verifies their own submission; publication needs another authorised person's approval of the exact revision (the author may then publish it); material changes invalidate approval; no Publisher role initially; permissions extensible; enforced transactionally on the backend; every transition audited; no role bypasses the workflow except the one explicit direct-publication exception of D-46 (R-55) | D-18, D-22, D-23; ADR-0011, ADR-0015, ADR-0016 | SC-12, SC-13 | transitionOpportunity, recordVerification, grantRole, revokeRole | SOD-01…SOD-14, PERM-01…PERM-03, WF-16, SEC-05 | OQ-13, OQ-16 |
| R-12 | Source provenance required to publish; verification is separate, evidence-based, auditable; publication never implies verification | D-14; spec §15; ADR-0007 | SC-03, SC-12 | recordVerification, getEditorialOpportunity, getOpportunity | VER-01…VER-05, UT-06, VIS-03 | OQ-07, OQ-29 |
| R-13 | Search: keyword + filters + sort; deterministic cursor pagination; empty and invalid-filter states | PR-08; spec §11 | SC-02 | listOpportunities | API-01, API-07, API-08, DB-04, PERF-01 | OQ-20, OQ-24 |
| R-14 | Quality: responsive 320/390/768/1440, keyboard accessible, WCAG 2.2 AA (accessibility precedes fidelity, D-19), loading/empty/error states | PR-09; spec §32 | all public screens | — | A11Y-01…A11Y-09, E2E-10 | OQ-11 |
| R-15 | Visual fidelity to the approved reference (tokens, square corners, no shadows/gradients) | D-08; D-19; ADR-0001; ADR-0012 | SC-01…SC-11, SC-14, SC-15 | — | VIS-01…VIS-05, A11Y-08 | OQ-24 |
| R-16 | Immutable audit trail of security-relevant and editorial actions; append-only | spec §15, §33; PR-07 | SC-12, SC-13 | adminListAuditEvents, getHistory | AUD-01…AUD-04, WF-16 | OQ-09 |
| R-17 | Security controls: CSRF, rate limits, headers/CSP, uniform auth responses, XSS/URL validation | SECURITY_ARCHITECTURE | all | getCsrfToken, register, login, requestPasswordReset | SEC-01…SEC-12 | OQ-16, OQ-17 |
| R-18 | Reliable verification/reset email through the outbox (retry, dead-letter, idempotency) | D-11; ADR-0004 | SC-04, SC-06, SC-07 | register, resendVerification, requestPasswordReset, retryOutbox | MAIL-01…MAIL-08 | OQ-03, OQ-30 |
| R-19 | Hybrid data model integrity: relational constraints and versioned category JSONB validation | D-12; ADR-0005; VALIDATION_SPEC | SC-12 | createDraft, saveDraft, transitionOpportunity | VAL-01…VAL-08, DB-05 | OQ-06, OQ-21, OQ-22 |
| R-20 | Administration: staff roles, account status, taxonomies, audit visibility, outbox retry | spec §17 admin nav; D-09 | SC-13 | adminListUsers, grantRole, revokeRole, changeUserStatus, adminListAuditEvents, retryOutbox | ADM-01…ADM-05 | OQ-13, OQ-16 |
| R-21 | Deadline and expiry: derived deadline state always correct at read time; unknown deadlines never auto-expire; timezone retained | PR-02/08; QUALITY-GATES | SC-02, SC-03, SC-10 | listOpportunities, getOpportunity, listSaved | UT-07, UT-08, IT-01, JOB-01 | OQ-14, OQ-20, OQ-22 |
| R-22 | Application handoff wording is accurate; UPNEXT never claims an application was submitted | spec §14; PRODUCT | SC-03 | getOpportunity | E2E-02, VIS-02, UT-09 | OQ-05 |
| R-23 | Privacy: data minimisation, notice, retention, deletion, no PII in logs | spec §25; SECURITY | SC-11, SC-14 | requestAccountDeletion, getProfile | PRIV-01…PRIV-06 | OQ-09 |
| R-24 | Observability and health: structured logs, request ids, health/readiness, job heartbeat, alerts | spec §33; QUALITY-GATES | — | healthLive, healthReady, getApiRoot | OPS-01…OPS-04 | OQ-26 |
| R-25 | Backups and tested restoration; migration rehearsal; rollback plan | spec §34; QUALITY-GATES | — | — | OPS-05…OPS-07 | OQ-27 |
| R-26 | Performance targets (LCP, INP, CLS, API latency) measured on realistic data | spec §31; QUALITY-GATES | SC-01…SC-03 | listOpportunities, getOpportunity | PERF-01…PERF-05 | OQ-11 |
| R-27 | Isolation from The Granite Post (no shared secrets, DB, networks; no changes without approval) | D-06; CLAUDE.md | — | — | OPS-08, OPS-09 (Phase 7 checklist) | OQ-10 |
| R-28 | Unpublished content (draft, in review, approved, rejected, takedown) is never public or indexed; 404 not 403 | ACCEPTANCE; spec §6 | SC-03 | getOpportunity | API-09, SEC-04, E2E-03 | OQ-20 |
| R-29 | Indexability: server-rendered public pages, metadata, canonical URL, sitemap, robots; staff/account pages noindex | IA; spec §6 | SC-01…SC-03, SC-12, SC-13, SC-14 | getOpportunity, getSitemapEntries | SEO-01…SEO-09 | OQ-01, OQ-20 |
| R-30 | Deferred scope is not exposed: eligibility decisions, advanced related items, uploads, native applications, candidate search, payments (alerts, seeker profiles and employer self-service were authorised by D-35 and D-38) | D-15; ADR-0008; PRD exclusions | SC-01…SC-03 | — | SCOPE-01, SCOPE-02 | OQ-24 |
| R-31 | Runtime versions are researched, pinned, patched and monitored for end of life | D-20; ADR-0013; VERSION_RECOMMENDATION | — | — | OPS-10…OPS-13 | OQ-28 |
| R-32 | Category-specific schemas stay drafts until approved; examples and validation recommendations exist for every launch category | D-21; ADR-0014; CATEGORY_SCHEMA_EXAMPLES | SC-12 | createDraft, saveDraft | CAT-01…CAT-08 | OQ-06, OQ-21, OQ-22, OQ-29 |
| R-33 | Staff access protections: two-step verification, shorter staff sessions, staff CSP, audited authentication events (provisional default P3-07 for OQ-16) | P3 review; SECURITY_ARCHITECTURE §3, §5.1; OQ-16 | SC-12, SC-13 | login, getMe | AUTH-13…AUTH-15, SEC-11 | OQ-13, OQ-16, OQ-17 |
| R-34 | Production preflight, least-privilege database roles and a local TLS rehearsal prove the configuration without deploying (P5-02, P5-03) | D-32; WS3 | — | — | PRE-01…PRE-04 | OQ-01, OQ-10, OQ-13 |
| R-35 | Encrypted backups with a tested restore path, tamper refusal and re-application of deletions after a restore (P5-04) | D-32; WS4 | — | — | BAK-01, BAK-02 | OQ-27 |
| R-36 | Job state, alert catalogue and debounced notifications; logs and alerts carry no personal data (P5-05) | D-32; WS4 | — | — | MON-01, MON-02 | OQ-26 |
| R-37 | Draft-only import, content-health report and a separation-of-duties audit support the launch content target without bypassing the workflow (P5-06) | D-18, D-22, D-32; WS6 | SC-12, SC-13 | — | EDT-01, EDT-02 | OQ-06, OQ-21, OQ-22, OQ-29 |
| R-38 | Change of e-mail address works only when e-mail delivery has been verified (D-31, P5-07) | D-31; WS1 | SC-11 | requestEmailChange, verifyEmail | ACC-01 | OQ-03 |
| R-39 | Signed bounce and complaint feed feeds the suppression list (P5-01) | D-32; WS1 | — | receiveEmailEvents | MAIL-09 | OQ-03 |
| R-40 | Personal-data inventory stays complete and no document claims legal approval (WS2) | D-32; WS2 | SC-14 | — | PRV-01, PRV-02 | OQ-09 |
| R-41 | Resend delivery events suppress only permanent bounces and complaints, verified on the raw body, once per event (D-34) | D-34; WS1 | — | receiveResendEmailEvents | MAIL-10, MAIL-11 | OQ-03 |
| R-42 | Employer registration and organisation claims: an ordinary confirmed account asks to act for an organisation; a claim grants nothing until staff decide it, and nobody decides their own claim (D-35) | D-35; Phase 6A | — | getEmployerOverview, searchOrganisationsToClaim, submitOrganisationClaim, withdrawOrganisationClaim | EMP-01, EMP-02, EMP-10 | OQ-03 |
| R-43 | Organisation verification is recorded by staff with a method and evidence, can be revoked by an Administrator, and never makes a listing verified (D-35, D-14) | D-35; D-14 | — | — | EMP-03, EMP-04, EMP-11 | — |
| R-44 | Company profiles are moderated revisions shown publicly only when approved by someone else and while the organisation is verified (D-35) | D-35; D-15 | — | getEmployerProfile, submitEmployerProfile, withdrawEmployerProfileRevision, getEmployerProfilePublic | EMP-05, EMP-12 | — |
| R-45 | Moderated job posting: employers author and submit through the existing publishing service for their own verified organisation; review, verification and publication stay staff-only under D-18 and D-22 (D-35) | D-35; D-18; D-22 | — | listEmployerListings, createEmployerListing, getEmployerListing, saveEmployerListing, submitEmployerListing, discardEmployerListing, reopenEmployerListing, amendEmployerListing, closeEmployerListing | EMP-06, EMP-07, EMP-08, EMP-13 | — |
| R-46 | Employer dashboard and basic listing analytics: aggregate counters only, no visitor data, saves as a number (D-35) | D-35 | — | getEmployerAnalytics, recordListingEvent | EMP-09, EMP-14 | — |
| R-47 | Job alerts: opt-in with recorded consent, daily or weekly, only newly published open listings that match, each at most once, nothing sent while e-mail delivery is unverified, one-click unsubscribe, removed with the account (D-38) | D-38; ADR-0023; B-01 | SC-16 | getJobAlert, updateJobAlert, unsubscribeJobAlert | ALR-01…ALR-06, SKR-03 | OQ-03 |
| R-48 | Compact jobseeker dashboard: recommended, saved (with open or closed state and how to apply), profile and alert settings; the saved-listings system is reused, not duplicated (D-38) | D-38; ADR-0023 | SC-10, SC-17 | listSaved, saveOpportunity, unsaveOpportunity, getForYou | SKR-01…SKR-04, API-06 | OQ-31 |
| R-49 | Employer notifications: claim, submission, publication, rejection, amendment, seven-day expiry reminder and expiry notices go to the right members once, through the existing outbox, and nothing is written while e-mail delivery is unverified | M2 (owner instruction 2026-10-28); ADR-0004; D-35 | — | — | NOTIF-01, NOTIF-02, NOTIF-03, NOTIF-04, NOTIF-05, NOTIF-06 | OQ-03 |
| R-50 | Public job reporting: anyone can report a public listing for one of seven reasons with text and an optional https link, no upload; validated on the server, rate limited, repeats collapsed; a report never removes or changes a listing | M2 (owner instruction 2026-10-28); D-41 | — | createListingReport | REPORT-01, REPORT-02, REPORT-03, REPORT-04, REPORT-05 | OQ-09 |
| R-51 | Staff moderation of reports in the existing Django Admin: queue, filters, notes, escalation, resolution, authorised listing actions through the publishing service, append-only history and audit; authors cannot decide reports about their own listings (D-18, D-22) | M2 (owner instruction 2026-10-28); D-41; D-18; D-22 | — | — | MOD-01, MOD-02, MOD-03, MOD-04, MOD-05 | OQ-09 |
| R-52 | Route-level loading states on private routes, in-page Suspense boundaries on public routes, a reusable skeleton system (one reduced-motion-aware pulse, layout-matched, light and dark), distinct loading, empty, error (with retry) and unauthorised states, global error handling with an accessible retry, responsive from 320px | M2 (owner instruction 2026-10-28); owner instruction 2026-10-30 (skeleton system); D-19 | — | — | STATE-01, STATE-02, STATE-03, STATE-04, STATE-05, STATE-06 | — |
| R-53 | Category specifications are reviewed against the loaded schemas and stay a proposal: no schema, migration or published-listing meaning changes before the owner approves OQ-06 | M2 (owner instruction 2026-10-28); D-21; P2-07 | — | — | CAT-01 | OQ-06 |
| R-54 | Public identity is UPNEXT Careers: flat black-and-white UN monogram and wordmark, monochrome Stripe-inspired design with Inter, the one official mailbox info@upnext.co.zw, canonical domain upnext.co.zw, branded e-mail and metadata, homepage and staff site, without changing architecture, security or the editorial workflow | D-42 (owner instruction 2026-10-28); D-39; D-40; D-33 (superseded naming) | SC-01 | — | BRAND-01, BRAND-02, BRAND-03, BRAND-04 | B-01; B-02 |
| R-55 | Staff workspace (Next.js, /workspace) on a staff API (/api/v1/staff/*) in the Stripe design system: permission-scoped dashboard, list, detail with actions, draft editor, activity, search, records and catalogue management (claims, profiles, verifications, reports, outbox, delivery, users, roles, audit, organisations, taxonomies, content health), two-step proof shared with the session, themes, mobile drawer; no new write path and no bypass of the workflow; Django Admin retired; Administrators and Editors publish staff-created listings directly (opp.publish_direct), audited as direct and self-approved, never for employer-owned listings, verification still independent | D-46; D-49; ADR-0024; ADR-0025 | SC-12, SC-13 | getStaffSession, getStaffTwoStep, verifyStaffTwoStep, getStaffDashboard, listStaffOpportunities, createStaffDraft, getStaffOpportunity, saveStaffDraft, previewStaffOpportunity, runStaffAction, listStaffActivity, searchStaff, listStaffCategories, listStaffOrganisations, listStaffRecordKinds, listStaffRecords, getStaffRecord, runStaffRecordAction, getStaffContentHealth, listStaffCatalogKinds, listStaffCatalog, createStaffCatalogRecord, getStaffCatalogRecord, updateStaffCatalogRecord, lookupStaffReference | DIRECT-01…DIRECT-12, STAFFAPI-01…STAFFAPI-23, E2E-CMS-01…E2E-CMS-08 | OQ-13 |
| R-56 | Staff management for Administrators (D-58): list, search, filter, sort and page staff; summary counts; profile with role, permissions, listing work, sessions and audit activity; invite by name, e-mail and an existing role with a single-use 72-hour link and no password sent; accept the invitation; resend; change role; suspend and reactivate; revoke sessions; send a recovery link; remove (deactivate, never delete) and reinstate; nobody changes their own access and the last active Administrator is protected; every change audited and the person told by branded e-mail; no Publisher role and no change to separation of duties | D-58; D-23; D-18; D-22; D-49 | SC-12, SC-13 | listStaffTeam, inviteStaff, getStaffMember, updateStaffMember, listStaffMemberActivity, runStaffMemberAction, acceptStaffInvitation | STAFFTEAM-01…STAFFTEAM-08 | OQ-13 |
| R-57 | Listing images (D-58): featured and optional sharing image uploaded in the job editor (preview, replace, remove, progress, drag and drop, mobile); content-based validation (JPEG, PNG, WebP, size and dimension limits), orientation applied, metadata removed, re-encoded under generated names on persistent storage; staff-only, rate limited, no orphans; absolute https addresses on public pages, cards, structured previews and Open Graph/Twitter cards; standard UPNEXT image when none; a picture never implies employer verification | D-58; D-56; D-14 | SC-01, SC-12 | uploadListingImage | IMG-01…IMG-08 | B-07 |
| R-58 | Trusted devices (D-59): after a verified code a person may trust a browser for 30 days; the server keeps only a hash of an HttpOnly cookie value; a correct password then skips the code unless the device is new, expired, revoked, used from a different kind of browser, doubted after failed attempts, or (staff) its last proved code is older than 24 hours; a password or two-step change, an Administrator's revocation, suspension, removal and role change revoke every device; trusted devices are managed in Account → Security; staff keep the second-step gate and fresh code every 24 hours | D-59; P3-07; D-54; OQ-16 | SC-12, SC-13 | listTrustedDevices, revokeAllTrustedDevices, revokeTrustedDevice | TRUST-01…TRUST-06 | OQ-16 |
| R-62 | Simpler publishing (D-62): duplicates judged by organisation, normalised title and listing details (one confirmation for a true duplicate, no id or explanation); no source fields; central Media Library (choose or upload, reuse across listings, unlinking never deletes the file); one Verify/Unverify switch enforced on the server and shown on the public page; six-part job form | D-62; D-58; D-56; D-46 | SC-12 | listStaffMedia, uploadStaffMedia, setStaffVerification | MEDIA-01, MEDIA-02, DUP-01, DUP-02, VERIFY-01, VERIFY-02 | OQ-34 |
| R-63 | Staff analytics (D-65): hourly and daily view counters without any visitor identifier, crawlers and prefetches excluded, rolling 24-hour, 7-day, 30-day and all-time figures in Harare time, chart, per-listing ranking with click-through rate of the same window, a Views column and per-listing statistics, a compact dashboard without a hero image, enforced analytics.read scope | D-65; D-36; D-49 | SC-12 | getStaffAnalytics, listStaffAnalyticsOpportunities | ANLY-01, ANLY-02, ANLY-03, ANLY-04 | OQ-34 |
| R-64 | Search-engine hardening and organic discovery (D-68): a page whose data could not be loaded is a server error, never 200 with noindex; metadata in <head> for every client; one canonical address per listing; the full JobPosting description; a sitemap with real lastmod values, company profiles and no shortened file on failure; six fact-defined landing pages, indexable only from three open listings; the Google Indexing API for JobPosting pages only, off by default, idempotent, quota-aware, retried with back-off, its key mounted in the worker only | D-68; D-51; D-28; P4-02 | SC-01, SC-02, SC-03 | listOpportunities, getSitemapEntries, getOpportunity | SEO-10, SEO-11, SEO-12, SEO-13, IDX-01, IDX-02, IDX-03 | OQ-20 |
| R-65 | Branded search (D-69): eight priority destinations linked from every public page with descriptive crawlable links; the seven public ones with unique titles, descriptions, headings and visible text, self-canonical, in the sitemap when they hold listings; Sign In linked but noindex and unlisted, crawlable so its noindex is read; the duplicate graduate landing page consolidated by one permanent redirect; home title, description and trailing-slash canonical as the owner specified; BreadcrumbList on category lists | D-69; D-68; D-51; P4-02 | SC-01, SC-02 | listOpportunities, getSitemapEntries | SEO-14 | OQ-20 |
| R-70 | Role-based landing (server-named dashboard) and the employer dashboard: own-organisation counts and analytics, filtered list, duplicate, preview, picture upload (D-70). Tests: test_role_landing.py, test_employer_dashboard.py, employer.test.tsx, accounts.test.tsx | D-70 | — | getEmployerDashboard, uploadEmployerImage, duplicateEmployerListing, previewEmployerListing, listEmployerCategories | — | — |
| R-72 | SEO monitoring and Indexing API hygiene (D-72, DRAFT): an Administrator-only page (/workspace/seo) with the Indexing API queue, quota, last run and last accepted submission, open and JobPosting-eligible jobs, jobs in the sitemap and structured-data findings, never presenting a notification as indexing; audited retry of failed or dead notifications, refused when superseded; no second URL_UPDATED for a republication that changes nothing visible; three editorial guides; an AdSense readiness audit | D-72; D-68; D-51 | — | getStaffSeo, listStaffSeoNotifications, retryStaffSeoNotification, retryStaffSeoDeadNotifications | IDX-04, IDX-05, SEO-15 | D-67 source attribution; Search Console API |
| R-73 | Public and seeker surface redesign (D-73, DRAFT): scoped Apple-inspired light-only tokens; header with Find Jobs, Categories, Locations, Career Guides, For Employers; category, location and guide directories; home without illustration (keyword, location, Search Jobs, latest, categories, locations, entry-level, guides, employer call to action, trust); footer; bottom navigation without private tabs for visitors; staff and employer dashboards unchanged | D-73; D-45 | SC-01, SC-02 | listOpportunities, listLocations, listCategories | UI-73-01, UI-73-02 | D-73 remaining layout work |
| R-74 | AdSense low-value remediation (D-74, DRAFT): the job page's About this listing shows publication and update dates, the primary recorded source (https link, date seen; nothing when none is recorded), the verification label explained with its check date and a link to the policy, and a note for free-webmail application addresses; titles never repeat the brand; long text wraps on phones; preflight warns on an empty place catalogue; guide drafts for editorial review (unpublished); discovery pages (/opportunities, category lists, home) send their listing links in the first HTML with no Suspense fallback, readable without JavaScript, search and filters as GET forms (narrows R-52); /categories shows real open counts, the newest listings and a guide per category; every list links the guides for its category | D-74; D-67 (superseded for the job page); D-51; D-68; R-52 (narrowed) | SC-01, SC-02, SC-03 | getOpportunity, listOpportunities | ADS-01, ADS-02, ADS-03, ADS-04 | O-1 to O-10 (docs/adsense/ADSENSE_LOW_VALUE_CONTENT_AUDIT_2026-11-14.md) |
| R-75 | Owner decisions of 2026-11-14 (D-75): verification standard enforced by the server (method, evidence note, recorded source, independent checker; append-only verification record; listings verified before the standard flagged for re-verification, never certified automatically, and say so publicly); disclosure on listings from organisations related to the operator; skeletons only for client-side transitions to discovery pages (first HTML complete); place catalogue seeding shown idempotent and non-destructive with a dry run and a read-only place report | D-75; D-74; D-62 (changed for turning Verified on); D-46; R-52 (narrowed) | SC-03, SC-12 | setStaffVerification, getOpportunity, listOpportunities, listLocations | VERSTD-01, VERSTD-02, NAV-01, PLACE-01 | Production seeding and migration need a deployment approval |
| R-78 | Career Insights blog and editorial CMS (D-78, DRAFT): database-backed articles with a working copy and an approved live snapshot; draft, submitted, in review, approved, published and archived states; nobody reviews or approves their own article (database trigger); a ten-item review checklist; a material change after approval needs a new approval; publication only of the exact approved content; server-side sanitising of the article body (nh3) and a second allow-list renderer in the browser; optimistic concurrency; slug redirects; database-managed categories, normalised tags and author profiles without invented credentials; placement (featured, editors' picks, top story) only for live articles; public /insights, article, category and author pages complete in the first HTML with Article and BreadcrumbList data and real dates; search, tag and later pages noindex; empty categories noindex; sitemap only with published articles; articles linked from the home page, opportunity lists and job pages by job category; the six /guides pages unchanged; no paywall, newsletter or popularity figures | D-78; D-18; D-22; D-23; D-46; D-73; D-74 | SC-01, SC-03 | getInsightsHome, listInsightsArticles, getInsightsArticle, listInsightsCategories, getInsightsAuthor, getInsightsSitemap, getStaffInsightsMeta, listStaffArticles, createStaffArticle, getStaffArticle, saveStaffArticle, runStaffArticleAction, setStaffArticlePlacement, previewStaffArticle, listStaffArticleHistory, listStaffArticleTags, listStaffArticleCategories, createStaffArticleCategory, updateStaffArticleCategory, listStaffAuthors, saveStaffAuthor | INS-01, INS-02, INS-03, INS-04, INS-05, INS-06 | No article is written or published by this change; the twelve planned articles need writing, review and approval |
| R-79 | AdSense audit engineering fixes (D-79, DRAFT): a public duplicate listing is merged into the listing kept (T16: archived as merged with its revisions, sources, verification records and history kept; an append-only redirect; saved copies follow; audited; one-person action under the takedown permission) and its address, any spelling of it and its report form move in one permanent 308 step; it leaves search, home, category lists, related listings and the sitemap; a dry-run-first, rerunnable cleanup command with a scan; duplicates are prevented by the issuer's vacancy reference and specific application or source addresses with tracking parameters removed (hard only with compatible titles, otherwise a warning), never published directly, re-checked under advisory locks at submission, publication and import; /insights shows the published guides as its main content while no article is published, with no placeholder and no search; the google-adsense-account meta tag on public pages whenever the publisher id is configured; ads only on open listings after their description and on guides; withdrawing consent or leaving an ad page pauses Google's requests | D-79; ADR-0027 (relaxes ADR-0006 §5); D-62 (narrowed: issuer identifiers); D-46 (direct publication refused for identifier matches); D-78; D-77; D-72 | SC-03 | getOpportunity, listOpportunities, getSitemapEntries | DUP-01, DUP-02, DUP-03, DUP-04, ADS-05, ADS-06, ADS-07 | Editorial confirmation of both pairs on the issuers' notices; AdSense dashboard checks; certified CMP (AS-B06); privacy wording (docs/adsense/ENGINEERING_FIXES_2026-11-16.md) |
| R-80 | Navigation without empty sections and employer identity (D-80, DRAFT): the public navigation (header, phone tabs, footer, home shortcuts and category cards, home search) offers only sections that hold something and restores them when they do; duplicate detection treats one employer under several organisation records as one and a place written more or less precisely as one place; an organisation name cannot be added twice | D-80; D-79; D-74 (O-8); D-62; D-73, D-78, D-69 (narrowed for empty sections) | SC-01, SC-02 | getSitemapEntries, listLocations, listOpportunities | ADS-01, ADS-02 | Owner and editorial work in docs/adsense/ADSENSE_READINESS_AUDIT_2026-11-16.md |
| R-81 | AdSense remediation (D-81, DRAFT): advertising serving is locked off in code during remediation, so no setting (including the legacy live mode of D-77) loads Google's advertising script, renders an ad unit or widens the CSP, and the privacy page states the effective status; ownership verification is metadata and /ads.txt only and needs only a well-formed publisher id (ca-pub- and 16 digits); a job page qualifies for an advertisement only when it is open, carries an editorial verification label (not Not verified, not awaiting re-verification) and has at least 600 characters of description and qualification text, and the slot re-checks the listing on the server; the web server logs configuration problems (base address, publisher id, mode) at start without printing values | D-81; D-77 (suspended for serving); D-79; D-75; D-72 | SC-03 | getOpportunity | ADS-08, ADS-09 | Certified CMP (AS-B06); AdSense dashboard rejection category; legal review of privacy wording; owner decision to unlock serving |

## 2. Screen register

| ID | Screen | Public path (IA; canonical paths OPEN OQ-01/OQ-20) | Spec section | Key states |
|---|---|---|---|---|
| SC-01 | Home | / | §19 Screen 1 | loaded, empty, error |
| SC-02 | Explore / search results | /opportunities (+ category filters) | §19 Screen 2 | loading, zero results, invalid filter, rate limited |
| SC-03 | Opportunity detail | /opportunities/{slug} | §19 Screen 3 | active, closing soon, expired, withdrawn, unknown deadline, unavailable source, not_verified/source_checked/issuer_verified |
| SC-04 | Register | /register | §19 Screen 4 | empty, invalid, submitting, accepted (check email), rate limited |
| SC-05 | Sign in | /sign-in | §19 Screen 4 | incorrect credentials, email not verified, session expired, rate limited |
| SC-06 | Verify email / pending verification | /verify-email | §19 Screen 4 | pending, success, invalid/expired token, resend throttled |
| SC-07 | Forgot / reset password | /forgot-password, /reset-password | §19 Screen 4 | request accepted, token invalid, success |
| SC-08 | Profile and preferences | /profile | §19 Screen 5 | incomplete, saved, validation; optional steps skippable |
| SC-09 | For You | /for-you | §19 Screen 6 | incomplete profile (still useful results), no matches |
| SC-10 | Saved | /saved | §19 Screen 7 | empty, expired item, unavailable item |
| SC-11 | Account settings | /account/settings | §19 Screen 8 | profile, email change, password, sessions, deletion request |
| SC-12 | Staff editorial workspace (Next.js; D-49, ADR-0025) | /workspace (noindex) | §19 Screen 9 | opportunity editor, provenance, direct publication, review queue, employer submissions, verification, history, conflict, rejection |
| SC-13 | Staff administration | /workspace (noindex) | §17 admin nav | users, roles, status, taxonomies, audit, outbox, settings |
| SC-14 | Static pages | /about, /contact, privacy, terms | §17 | content OQ-09 |
| SC-16 | Job alerts and unsubscribe | /alerts, /alerts/unsubscribe | Phase 6B | off, on, consent missing, delivery not yet verified, invalid link |
| SC-17 | Jobseeker dashboard | /dashboard | Phase 6B | empty profile, recommendations, saved, alerts off or on |
| SC-15 | System states | — | §19, user journeys | offline, API error, 404, 429, session expiry |

## 3. API operation coverage

| Operation | Method path | Tag | Requirements |
|---|---|---|---|
| `getApiRoot` | GET `/` | health | R-24 |
| `listOpportunities` | GET `/opportunities` | public | R-01, R-13, R-21, R-26, R-73, R-74, R-75, R-79, R-80, R-65, R-64 |
| `getOpportunity` | GET `/opportunities/{slug}` | public | R-02, R-03, R-12, R-21, R-22, R-26, R-28, R-29, R-74, R-75, R-79, R-81, R-64 |
| `getEmployerOverview` | GET `/employer/overview` | employer | R-42 |
| `searchOrganisationsToClaim` | GET `/employer/organisations/search` | employer | R-42 |
| `submitOrganisationClaim` | POST `/employer/claims` | employer | R-42 |
| `withdrawOrganisationClaim` | DELETE `/employer/claims/{claim_id}` | employer | R-42 |
| `getEmployerProfile` | GET `/employer/organisations/{organisation_id}/profile` | employer | R-44 |
| `submitEmployerProfile` | POST `/employer/organisations/{organisation_id}/profile` | employer | R-44 |
| `withdrawEmployerProfileRevision` | DELETE `/employer/organisations/{organisation_id}/profile/revisions/{revision_id}` | employer | R-44 |
| `listEmployerListings` | GET `/employer/organisations/{organisation_id}/listings` | employer | R-45 |
| `createEmployerListing` | POST `/employer/organisations/{organisation_id}/listings` | employer | R-45 |
| `getEmployerDashboard` | GET `/employer/organisations/{organisation_id}/dashboard` | employer | R-70 |
| `listEmployerCategories` | GET `/employer/categories` | employer | R-70 |
| `uploadEmployerImage` | POST `/employer/images` | employer | R-70 |
| `getEmployerAnalytics` | GET `/employer/organisations/{organisation_id}/analytics` | employer | R-46 |
| `getEmployerListing` | GET `/employer/listings/{opportunity_id}` | employer | R-45 |
| `saveEmployerListing` | PATCH `/employer/listings/{opportunity_id}` | employer | R-45 |
| `submitEmployerListing` | POST `/employer/listings/{opportunity_id}/submit` | employer | R-45 |
| `discardEmployerListing` | POST `/employer/listings/{opportunity_id}/discard` | employer | R-45 |
| `reopenEmployerListing` | POST `/employer/listings/{opportunity_id}/reopen` | employer | R-45 |
| `previewEmployerListing` | GET `/employer/listings/{opportunity_id}/preview` | employer | R-70 |
| `duplicateEmployerListing` | POST `/employer/listings/{opportunity_id}/duplicate` | employer | R-70 |
| `amendEmployerListing` | POST `/employer/listings/{opportunity_id}/amend` | employer | R-45 |
| `closeEmployerListing` | POST `/employer/listings/{opportunity_id}/close` | employer | R-45 |
| `getEmployerProfilePublic` | GET `/employers/{slug}` | public | R-44 |
| `recordListingEvent` | POST `/opportunities/{slug}/events` | public | R-46 |
| `createListingReport` | POST `/opportunities/{slug}/reports` | public | R-50 |
| `getSitemapEntries` | GET `/sitemap` | public | R-29, R-79, R-80, R-65, R-64 |
| `listCategories` | GET `/categories` | public | R-01, R-73 |
| `listLocations` | GET `/locations` | public | R-01, R-73, R-75, R-80 |
| `listSectors` | GET `/sectors` | public | R-01 |
| `searchSkills` | GET `/skills` | public | R-07 |
| `getCsrfToken` | GET `/auth/csrf` | auth | R-04, R-17 |
| `register` | POST `/auth/register` | auth | R-04, R-17, R-18 |
| `verifyEmail` | POST `/auth/email/verify` | auth | R-04, R-38 |
| `resendVerification` | POST `/auth/email/resend` | auth | R-04, R-18 |
| `receiveEmailEvents` | POST `/hooks/email` | auth | R-39 |
| `receiveResendEmailEvents` | POST `/hooks/email/resend` | auth | R-41 |
| `listAuthProviders` | GET `/auth/providers` | auth | R-04 |
| `startGoogleSignIn` | GET `/auth/google/start` | auth | R-04 |
| `googleSignInCallback` | GET `/auth/google/callback` | auth | R-04 |
| `login` | POST `/auth/login` | auth | R-04, R-06, R-17, R-33 |
| `loginTwoStep` | POST `/auth/login/two-step` | auth | R-04 |
| `logout` | POST `/auth/logout` | auth | R-04 |
| `requestPasswordReset` | POST `/auth/password-reset/request` | auth | R-04, R-17, R-18 |
| `confirmPasswordReset` | POST `/auth/password-reset/confirm` | auth | R-04 |
| `acceptStaffInvitation` | POST `/auth/staff-invitation/accept` | auth | R-56 |
| `changePassword` | POST `/auth/password/change` | auth | R-04 |
| `getMe` | GET `/me` | me | R-04, R-06, R-33 |
| `updateMe` | PATCH `/me` | me | R-04 |
| `requestEmailChange` | POST `/me/email-change` | me | R-04, R-38 |
| `getTwoStep` | GET `/me/two-step` | me | R-04 |
| `startTwoStepSetup` | POST `/me/two-step/setup` | me | R-04 |
| `confirmTwoStepSetup` | POST `/me/two-step/confirm` | me | R-04 |
| `disableTwoStep` | POST `/me/two-step/disable` | me | R-04 |
| `replaceTwoStepRecoveryCodes` | POST `/me/two-step/recovery-codes` | me | R-04 |
| `requestAccountDeletion` | POST `/me/deletion-request` | me | R-05, R-23 |
| `cancelAccountDeletion` | DELETE `/me/deletion-request` | me | R-05 |
| `getProfile` | GET `/me/profile` | me | R-07, R-23 |
| `updateProfile` | PATCH `/me/profile` | me | R-07 |
| `deleteProfile` | DELETE `/me/profile` | me | R-07 |
| `resetProfilePreferences` | POST `/me/profile/reset-preferences` | me | R-07 |
| `getJobAlert` | GET `/me/alerts` | alerts | R-47 |
| `updateJobAlert` | PUT `/me/alerts` | alerts | R-47 |
| `unsubscribeJobAlert` | POST `/alerts/unsubscribe` | alerts | R-47 |
| `listSessions` | GET `/me/sessions` | me | R-05 |
| `revokeSession` | DELETE `/me/sessions/{session_id}` | me | R-05 |
| `listTrustedDevices` | GET `/me/trusted-devices` | me | R-58 |
| `revokeAllTrustedDevices` | DELETE `/me/trusted-devices` | me | R-58 |
| `revokeTrustedDevice` | DELETE `/me/trusted-devices/{device_id}` | me | R-58 |
| `listSaved` | GET `/me/saved` | me | R-09, R-21, R-48 |
| `saveOpportunity` | PUT `/me/saved/{opportunity_id}` | me | R-09, R-48 |
| `unsaveOpportunity` | DELETE `/me/saved/{opportunity_id}` | me | R-09, R-48 |
| `getForYou` | GET `/discovery/for-you` | discovery | R-08, R-48 |
| `listEditorialOpportunities` | GET `/editorial/opportunities` | editorial | R-10 |
| `createDraft` | POST `/editorial/opportunities` | editorial | R-10, R-19, R-32 |
| `getEditorialOpportunity` | GET `/editorial/opportunities/{id}` | editorial | R-10, R-12 |
| `saveDraft` | PATCH `/editorial/opportunities/{id}/draft` | editorial | R-10, R-19, R-32 |
| `transitionOpportunity` | POST `/editorial/opportunities/{id}/transitions` | editorial | R-10, R-11, R-19 |
| `recordVerification` | POST `/editorial/opportunities/{id}/verification-records` | editorial | R-11, R-12 |
| `getHistory` | GET `/editorial/opportunities/{id}/history` | editorial | R-10, R-16 |
| `searchOrganisations` | GET `/editorial/organisations` | editorial | R-10 |
| `createOrganisation` | POST `/editorial/organisations` | editorial | R-10 |
| `updateOrganisation` | PATCH `/editorial/organisations/{organisation_id}` | editorial | R-10 |
| `adminListUsers` | GET `/admin/users` | administration | R-20 |
| `grantRole` | POST `/admin/users/{user_id}/roles` | administration | R-11, R-20 |
| `revokeRole` | POST `/admin/users/{user_id}/roles/{role}/revoke` | administration | R-11, R-20 |
| `changeUserStatus` | PATCH `/admin/users/{user_id}/status` | administration | R-06, R-20 |
| `adminListAuditEvents` | GET `/admin/audit-events` | administration | R-16, R-20 |
| `retryOutbox` | POST `/admin/email-outbox/{outbox_id}/retry` | administration | R-18, R-20 |
| `healthLive` | GET `/health/live` | health | R-24 |
| `healthReady` | GET `/health/ready` | health | R-24 |
| `getStaffSession` | GET `/staff/session` | staff | R-55 |
| `getStaffTwoStep` | GET `/staff/two-step` | staff | R-55 |
| `verifyStaffTwoStep` | POST `/staff/two-step` | staff | R-55 |
| `getStaffAnalytics` | GET `/staff/analytics` | staff | R-63 |
| `listStaffAnalyticsOpportunities` | GET `/staff/analytics/opportunities` | staff | R-63 |
| `uploadListingImage` | POST `/staff/images` | staff | R-57 |
| `getInsightsHome` | GET `/insights/home` | public | R-78 |
| `listInsightsArticles` | GET `/insights/articles` | public | R-78 |
| `getInsightsArticle` | GET `/insights/articles/{slug}` | public | R-78 |
| `listInsightsCategories` | GET `/insights/categories` | public | R-78 |
| `getInsightsAuthor` | GET `/insights/authors/{slug}` | public | R-78 |
| `getInsightsSitemap` | GET `/insights/sitemap` | public | R-78 |
| `getStaffInsightsMeta` | GET `/staff/insights/meta` | staff | R-78 |
| `listStaffArticles` | GET `/staff/insights/articles` | staff | R-78 |
| `createStaffArticle` | POST `/staff/insights/articles` | staff | R-78 |
| `getStaffArticle` | GET `/staff/insights/articles/{articleId}` | staff | R-78 |
| `saveStaffArticle` | PATCH `/staff/insights/articles/{articleId}` | staff | R-78 |
| `runStaffArticleAction` | POST `/staff/insights/articles/{articleId}/actions/{action}` | staff | R-78 |
| `setStaffArticlePlacement` | PUT `/staff/insights/articles/{articleId}/placement` | staff | R-78 |
| `previewStaffArticle` | GET `/staff/insights/articles/{articleId}/preview` | staff | R-78 |
| `listStaffArticleHistory` | GET `/staff/insights/articles/{articleId}/history` | staff | R-78 |
| `listStaffArticleTags` | GET `/staff/insights/tags` | staff | R-78 |
| `listStaffArticleCategories` | GET `/staff/insights/categories` | staff | R-78 |
| `createStaffArticleCategory` | POST `/staff/insights/categories` | staff | R-78 |
| `updateStaffArticleCategory` | PATCH `/staff/insights/categories/{categoryId}` | staff | R-78 |
| `listStaffAuthors` | GET `/staff/insights/authors` | staff | R-78 |
| `saveStaffAuthor` | PUT `/staff/insights/authors/{userId}` | staff | R-78 |
| `listStaffMedia` | GET `/staff/media` | staff | R-62 |
| `uploadStaffMedia` | POST `/staff/media` | staff | R-62 |
| `listStaffTeam` | GET `/staff/team` | staff | R-56 |
| `inviteStaff` | POST `/staff/team` | staff | R-56 |
| `getStaffMember` | GET `/staff/team/{targetId}` | staff | R-56 |
| `updateStaffMember` | PATCH `/staff/team/{targetId}` | staff | R-56 |
| `listStaffMemberActivity` | GET `/staff/team/{targetId}/activity` | staff | R-56 |
| `runStaffMemberAction` | POST `/staff/team/{targetId}/actions/{action}` | staff | R-56 |
| `getStaffDashboard` | GET `/staff/dashboard` | staff | R-55 |
| `listStaffOpportunities` | GET `/staff/opportunities` | staff | R-55 |
| `createStaffDraft` | POST `/staff/opportunities` | staff | R-55 |
| `getStaffOpportunity` | GET `/staff/opportunities/{opportunityId}` | staff | R-55 |
| `setStaffVerification` | PUT `/staff/opportunities/{opportunityId}/verification` | staff | R-75, R-62 |
| `saveStaffDraft` | PATCH `/staff/opportunities/{opportunityId}/draft` | staff | R-55 |
| `previewStaffOpportunity` | GET `/staff/opportunities/{opportunityId}/preview` | staff | R-55 |
| `runStaffAction` | POST `/staff/opportunities/{opportunityId}/actions/{action}` | staff | R-55 |
| `listStaffActivity` | GET `/staff/activity` | staff | R-55 |
| `searchStaff` | GET `/staff/search` | staff | R-55 |
| `listStaffCategories` | GET `/staff/categories` | staff | R-55 |
| `listStaffOrganisations` | GET `/staff/organisations` | staff | R-55 |
| `listStaffRecordKinds` | GET `/staff/records` | staff | R-55 |
| `listStaffRecords` | GET `/staff/records/{kind}` | staff | R-55 |
| `getStaffRecord` | GET `/staff/records/{kind}/{recordId}` | staff | R-55 |
| `runStaffRecordAction` | POST `/staff/records/{kind}/{recordId}/actions/{action}` | staff | R-55 |
| `getStaffContentHealth` | GET `/staff/content-health` | staff | R-55 |
| `getStaffSeo` | GET `/staff/seo` | staff | R-72 |
| `listStaffSeoNotifications` | GET `/staff/seo/notifications` | staff | R-72 |
| `retryStaffSeoDeadNotifications` | POST `/staff/seo/notifications/retry-dead` | staff | R-72 |
| `retryStaffSeoNotification` | POST `/staff/seo/notifications/{notification_id}/retry` | staff | R-72 |
| `listStaffCatalogKinds` | GET `/staff/catalog` | staff | R-55 |
| `listStaffCatalog` | GET `/staff/catalog/{kind}` | staff | R-55 |
| `createStaffCatalogRecord` | POST `/staff/catalog/{kind}` | staff | R-55 |
| `getStaffCatalogRecord` | GET `/staff/catalog/{kind}/{recordId}` | staff | R-55 |
| `updateStaffCatalogRecord` | PATCH `/staff/catalog/{kind}/{recordId}` | staff | R-55 |
| `lookupStaffReference` | GET `/staff/lookup/{what}` | staff | R-55 |

## 4. Test catalogue (planned)

Families: **UT** Unit; **IT** Integration; **DB** Database constraint / migration; **API** API contract; **AUTH** Authentication; **E2E** Playwright end to end; **A11Y** Accessibility; **VIS** Visual comparison to reference; **SEC** Security / authorisation; **IDX** Google Indexing API; **WF** Workflow state machine; **SOD** Separation of duties; **VER** Verification & provenance; **VAL** Validation; **AUD** Audit; **MAIL** Email outbox; **PRE** Production preflight and database privileges; **BAK** Backup and restore; **MON** Monitoring and alerting; **EDT** Editorial launch tooling; **ACC** Account completion; **PRV** Privacy documentation; **ADM** Administration; **PRIV** Privacy; **OPS** Operations; **PERF** Performance; **JOB** Scheduled jobs; **SEO** SEO/indexing; **SCOPE** Scope guard; **PRF** Seeker profile; **FY** For You engine; **ALR** Job alerts; **SKR** Jobseeker browser journey.

| Test id | Intent |
|---|---|
| TRUST-01 | Trusting a device after a verified code: unticked by default, HttpOnly/SameSite cookie, only a hash stored, 30-day expiry, replaces the earlier device, bounded per person |
| TRUST-02 | Recognition: the same browser skips the code but never the password; new browsers, forged or another person's cookies, expired, revoked, a different kind of browser and runs of failed attempts are challenged |
| TRUST-03 | Staff: a trusted device skips the code only within 24 hours of the last proved code, skipping never refreshes the proof, a code refreshes it, a live session and an old session flag are held to the same limit |
| TRUST-04 | Revocation: password change and reset, enrolling, disabling, recovery codes and reset of two-step verification, an Administrator's action, suspension, removal and role change each revoke every device, audited |
| TRUST-05 | Account → Security: list, forget one, forget all, own devices only, CSRF, no IDOR; logout and session expiry leave no second-step flag behind |
| TRUST-06 | Trust option, devices panel and requests in the browser (Vitest); nothing in browser storage |
| STAFFTEAM-01 | Administrator invites staff: account pending with an unusable password, role recorded without authority, single-use 72-hour link, no password in the e-mail, audit without secrets, duplicate e-mail refused |
| STAFFTEAM-02 | Invitation acceptance chooses the password, activates the account once, refuses weak passwords, reused or expired links with one answer, and cannot be replaced by e-mail verification |
| STAFFTEAM-03 | Only Administrators reach any staff-management endpoint; Editors, Contributors, seekers and anonymous callers are refused; a seeker id is a 404; CSRF required; unknown fields are refused |
| STAFFTEAM-04 | Role change replaces the role (revoked, never deleted), is audited, e-mailed and effective at once; no self-service; separation of duties is untouched |
| STAFFTEAM-05 | Suspension blocks sign-in and ends sessions; reactivation restores access; revoking sessions signs the person out; recovery links are single-use resets |
| STAFFTEAM-06 | The last active Administrator and one's own account are protected from role change, suspension and removal |
| STAFFTEAM-07 | Removal deactivates without deleting listings, reviews, verifications or audit history; confirmation required; cancelled invitations are void; reinstatement works |
| STAFFTEAM-08 | List, search, filters, sort, paging, summary counts, profile statistics and activity; Staff management pages, accept-invitation page and navigation (Vitest) |
| IMG-01 | Validation by decoded content: JPEG, PNG and WebP accepted; scripts, GIF, BMP, PDF, truncated and fake-extension files refused; size and dimension limits |
| IMG-02 | Normalisation: orientation applied, metadata removed, transparency flattened, first frame only, large pictures scaled down and optimised |
| IMG-03 | Storage under generated names, persistence across a fresh storage object, only generated names accepted, media served in development and tests |
| IMG-04 | Upload endpoint: authorised staff only, CSRF, rate limit, oversized body 413, meaningful error codes |
| IMG-05 | Attach, replace and remove through the draft save: audited, old files removed when unreferenced, files used by a published revision kept, names re-validated, author only, employers refused |
| IMG-06 | Unattached uploads are swept after a day; attached ones stay |
| IMG-07 | Public API image block with absolute https addresses, sharing-image fallback, no invented picture, no verification claim; revision hash |
| IMG-08 | Upload component, job-editor state and payload, job page image, card image and Open Graph/Twitter metadata (Vitest) |
| MEDIA-01 | Media Library: upload registers one asset (identical uploads reused), thumbnails, search, paging, usage counts, permissions, migration of earlier uploads |
| MEDIA-02 | Reuse across listings; removing or replacing a picture never deletes the file; library browser, picker and upload component (Vitest) |
| ANLY-01 | Counting: hourly and daily counters agree, a real browser view and an apply click are counted, crawlers, scripts, previews, prefetches and requests without a User-Agent are not, closed listings are not, nothing identifying a visitor is stored |
| ANLY-02 | Windows and buckets: rolling 24-hour, 7-day and 30-day edges, all-time from the daily counters, no invented history, Harare day boundaries, hourly, daily, weekly and monthly series zero-filled and equal to the cards |
| ANLY-03 | Ranking: per-listing views, apply clicks and click-through rate of the same window (blank without views), sort, search, paging, Harare date ranges and their validation, the Views column and per-listing statistics |
| ANLY-04 | Access and cost: analytics.read for Editors and Administrators only, scope enforced on the server, cache, query counts that do not grow with listings, retention, and the staff interface (Vitest: chart, panel, view, table, skeleton, empty and error states, view-beacon behaviour, hero image removed from staff pages only) |
| DUP-01 | Duplicate rules: same organisation and title needs one confirmation; different titles, shared address, e-mail or source never flagged; similar and differing-detail cases only warn |
| DUP-02 | Staff API reports duplicates and accepts the single confirmation; source fields are absent from the job form and payload |
| VERIFY-01 | Verification switch: idempotent, records who and when, does not change row_version, survives amendment, public level follows it, migration of earlier levels |
| VERIFY-02 | Verification permission enforced on the server (Contributor, seeker, anonymous, missing CSRF refused); table and detail toggle (Vitest) |
| UT-01 | Unknown salary/deadline/requirements render as 'Not stated'; never defaulted |
| UT-02 | Slug generation: format, collision retry, reserved words; immutability after assignment |
| UT-03 | Profile validation limits and clear-on-null semantics |
| UT-04 | Scoring engine: known match / known mismatch / unknown distinguished; deterministic; versioned |
| UT-05 | Reasons text derives from the same factors as the ranking (explanation parity); no 'you qualify' wording |
| UT-06 | Verification level computation from records (supersession, outcome, author exclusion) |
| UT-07 | Deadline-state derivation incl. closing_soon window, unknown, expired; UTC comparison; Africa/Harare display |
| UT-08 | Date-only deadline end-of-day semantics (once OQ-22 decided) |
| UT-09 | Application CTA label by method; never implies submission |
| API-01 | GET /opportunities: filters, sort, empty result, anonymous access |
| API-02 | Categories/locations/sectors endpoints; inactive rows excluded |
| API-03 | GET /opportunities/{slug}: fields, unknown handling, sources, verification block |
| API-04 | Profile GET/PATCH: partial update, arrays replace, ownership |
| API-05 | For You: incomplete profile still returns results; unknowns reported; response shape |
| API-06 | Saved: idempotent PUT/DELETE, availability states, unique per user |
| API-07 | Cursor pagination stable under inserts; tampered cursor → invalid_cursor |
| API-08 | Invalid filter/param → 400 invalid_filter naming the parameter |
| API-09 | Non-public listing → 404 for anonymous and unauthorised staff |
| DB-01 | UUID primary keys immutable (update rejected) |
| DB-02 | Slug unique, immutable after first publication (trigger) |
| DB-03 | saved_opportunity unique(user, opportunity) |
| DB-04 | Query plans use intended indexes on seeded realistic data; statement timeout enforced |
| DB-05 | Version immutability trigger; one live and one pipeline version partial unique constraints |
| IT-01 | Expiry job idempotent and concurrency-safe; unknown deadline untouched |
| IT-05 | Account deletion scrubs personal data per rules (once OQ-09 decided) |
| AUTH-01 | Register returns identical 202 for new/existing email |
| AUTH-02 | Verify email: success, expired, reused, tampered token; no auto login |
| AUTH-03 | Login: generic failure for unknown email/wrong password; timing bucket check |
| AUTH-04 | Login throttling per IP/email/pair; Retry-After |
| AUTH-05 | Password reset request uniform; confirm revokes all sessions; token single use |
| AUTH-06 | Password policy: length, common-password list, similarity |
| AUTH-07 | Session cookie flags; rotation at login/password change |
| AUTH-08 | CSRF required on every mutation; Origin enforced; login CSRF |
| AUTH-09 | Change email requires re-auth; new address verified before switch; old notified |
| AUTH-10 | List/revoke sessions; cannot see/revoke another user's |
| AUTH-11 | Re-authentication window for sensitive actions |
| AUTH-12 | Status enforcement: suspended/deactivated sessions invalidated at once |
| AUTH-13 | Staff second step: every /workspace page and staff API endpoint needs a verified TOTP or recovery code in the session; API sessions do not bypass it; codes are single-use per time step; failures limited and audited |
| AUTH-14 | Staff second-step lifecycle: first-time enrolment, recovery codes shown once, audited reset (administrator or break-glass), secret not stored |
| AUTH-15 | Session lifetimes: seeker 7 days idle / 30 days absolute; staff 30 minutes idle / 8 hours absolute; expired sessions are logged out |
| WF-01 | Every legal transition T01–T15 succeeds for the permitted role |
| WF-02 | Every illegal (state, action) pair returns invalid_transition |
| WF-03 | Submit requires publish-grade validation, source, location, future deadline |
| WF-04 | Approval bound to content hash; stale approval rejected |
| WF-05 | Reject/return require reasons; history preserved |
| WF-06 | Publish assigns slug once; supersedes previous live version |
| WF-07 | Amendment: one open at a time; public sees live until amendment published |
| WF-08 | Takedown removes public visibility immediately; one-person action |
| WF-09 | Optimistic locking: stale row_version → state_conflict |
| WF-10 | Audit + publishing_event written in the same transaction; failure rolls back |
| WF-11 | Expiry transition by system only at deadline; manual expire by an Editor or Administrator |
| WF-12 | Discard/reopen flows |
| WF-13 | Scheduled publish (only if OQ-14 approved) |
| WF-14 | Concurrent transition attempts: exactly one wins |
| WF-16 | Every transition audit row records actor, capacity (role exercised), from/to status, version and request id; tampering attempts fail |
| WF-15 | Organisation search/create/edit: permissions (Contributor/Editor create; Editor/Administrator edit), duplicate suggestions, audit |
| SOD-01 | Author cannot approve/reject own submission |
| SOD-02 | Author cannot record verification |
| SOD-03 | Author cannot publish |
| SOD-04 | Two-person path: the approving Editor/Administrator may publish the same listing (D-18) |
| SOD-05 | Person holding several roles still blocked on own chain (identity-based) |
| SOD-06 | Administrator without editorial role has no transition |
| SOD-07 | Direct state write via Django Admin impossible; DB trigger blocks bypass |
| SOD-08 | Role grant/revoke audited as privileged; non-admin cannot grant |
| SOD-09 | Administrator approves and publishes another person's listing; denied for a listing they authored |
| SOD-10 | Author with Editor/Administrator authority may publish their own listing only when another authorised person approved the exact revision (hash match); refused otherwise (D-22) |
| SOD-11 | Author is notified when the submission is approved, rejected or published (proposed) |
| SOD-12 | Guard failures are refused with separation_of_duties and audited as security events |
| PERM-01 | Role registry contains exactly contributor, editor, administrator; no publisher role value, permission set, API enum or UI (D-23) |
| PERM-02 | A role added to a test registry is honoured by has_permission and the policy guards with no guard change (extensibility) |
| PERM-03 | Registry grants match ROLE_PERMISSION_MATRIX.md exactly for every role × permission code |
| SOD-13 | Publication guard is evaluated inside the publish transaction after a row lock (no check-then-act race) |
| SOD-14 | Report of author/approver pairs and same-person approve+publish events is generated from audit data |
| VER-01 | Publishing an unverified listing shows not_verified |
| VER-02 | Verification evidence note and method rules; supersession |
| VER-03 | New version does not inherit verification |
| VER-04 | Provenance required: ≥1 source, exactly one primary |
| VER-05 | UI never uses 'verified' for source_checked |
| VAL-01 | Boundary tests for every limit in VALIDATION_SPEC |
| VAL-02 | Text normalisation and control-character rejection |
| VAL-03 | URL fuzz corpus (schemes, userinfo, IP hosts, IDN, length) |
| VAL-04 | Markdown sanitiser XSS corpus |
| VAL-05 | Category JSON Schema fixtures per version; additional properties rejected |
| VAL-06 | Money/currency/period pairing rules |
| VAL-07 | Duplicate detection hard/soft rules (OQ-08) |
| VAL-08 | Search query injection/abuse corpus |
| SEC-01 | Security headers and CSP present on all responses |
| SEC-02 | Dependency, secret and image scans clean in CI |
| SEC-03 | Cross-account access to profile, saved, sessions denied (BOLA suite) |
| SEC-04 | Hidden objects return 404 not 403 |
| SEC-05 | Generated role×capability matrix test (allowed and denied) |
| SEC-06 | Rate-limit coverage for every throttled endpoint |
| SEC-07 | No server-side URL fetch in publishing/verification modules (architecture test) |
| SEC-08 | Open-redirect: login 'next' only same-origin allow-listed paths |
| SEC-09 | Logs contain no passwords/tokens/emails (scrub test) |
| SEC-10 | Mass-assignment: status/roles/email_verified_at not writable via public APIs |
| SEC-11 | Staff site sends a Content-Security-Policy (scripts from this origin only), noindex, and no-store |
| SEC-12 | Production start-up refuses unsafe configuration (staff two-step off, demo tools, short HSTS, wildcard hosts, non-https origins, shared token key, development e-mail backends) |
| AUD-01 | Audit table rejects UPDATE/DELETE for the app role |
| AUD-02 | Every catalogued action produces an audit row |
| AUD-03 | Audit survives user deletion (pseudonymised actor_ref) |
| AUD-04 | Admin audit view filters and is read-only |
| MAIL-01 | Outbox row created in the same transaction as the token |
| MAIL-02 | Worker claims with SKIP LOCKED; two workers never send the same row concurrently |
| MAIL-03 | Retry back-off and attempts cap; permanent failure → dead |
| MAIL-04 | Stale 'sending' rows recovered |
| MAIL-05 | Idempotency key prevents duplicate enqueue |
| MAIL-06 | Fake/console sender contract test; provider adapter contract test (after OQ-03) |
| MAIL-07 | Heartbeat and dead-letter alerting |
| MAIL-08 | Suppression list: a permanently refused recipient is not retried and the list holds no addresses |
| ADM-01 | User list never exposes hashes/tokens |
| ADM-02 | Role grant/revoke endpoints and audit |
| ADM-03 | Status change effects and audit |
| ADM-04 | Outbox retry permission and idempotency |
| ADM-05 | Taxonomy changes audited; category codes immutable |
| PRIV-01 | Profile fields optional; removal works |
| PRIV-02 | Deletion removes profile, saved, sessions, tokens; email tombstoned |
| PRIV-03 | No PII beyond policy in API responses |
| PRIV-04 | Privacy notice and terms pages exist and are linked (content OQ-09) |
| PRIV-05 | Retention jobs purge expired tokens/sessions/outbox payloads |
| PRIV-06 | Deletion is cancellable during the cooling-off period, idempotent, refused for staff accounts until offboarded, and leaves no personal data in account, outbox, session or audit rows |
| OPS-01 | Health live/ready behave; ready fails on DB outage; no config leakage |
| OPS-02 | Structured logs include request id |
| OPS-03 | Job runs recorded and monitored |
| OPS-04 | Error tracking receives a test exception (after OQ-26) |
| OPS-05 | Backup restore rehearsal documented with evidence |
| OPS-06 | Migration rehearsal on a copy; forward-only |
| OPS-07 | Rollback procedure rehearsed |
| OPS-08 | Phase 7 pre-deploy checklist: Granite config read-only inspection recorded |
| OPS-10 | Lockfiles and container images match the approved version pins (VERSION_RECOMMENDATION); build fails on drift |
| OPS-11 | Dependency and image advisory scan: no known high/critical vulnerabilities in pinned versions, on every build and weekly |
| OPS-12 | End-of-life watch fails the build within 90 days of a pinned runtime's end of life |
| OPS-13 | Django migrations and test-suite pass on the pinned PostgreSQL major with the pinned Python and psycopg (task V-01) |
| OPS-09 | Resource limits and network isolation verified |
| PERF-01 | Search benchmark on realistic data volume (documented hardware) |
| PERF-02 | Public page Core Web Vitals on mid-range mobile profile |
| PERF-03 | Load test against agreed capacity assumptions (OQ-11) |
| JOB-01 | Expiry job runs on schedule; heartbeat; overlap protection |
| SEO-01 | Server-rendered detail page includes title, meta, canonical, structured data |
| SEO-02 | Sitemap lists only public listings |
| SEO-03 | noindex on staff, account, auth pages |
| SEO-04 | robots.txt; expired/withdrawn policy once OQ-20 decided |
| SEO-05 | JobPosting states only facts the listing states; JSON-LD output cannot break out of its element |
| SEO-06 | List indexing (D-51): the plain list and one known category with open listings are indexable; empty, searched, filtered, sorted and resized views are noindex with the right canonical; later pages are self-canonical |
| SEO-07 | JobPosting: none after the deadline, a place is required, remote needs an applicant country, pay needs a period and an ISO currency, identifier as PropertyValue; Article only for the guides |
| SEO-08 | Sitemap, robots.txt, canonical and noindex agree: sitemap addresses are crawlable, indexable and self-canonical; no rule hides a linked noindex page; every non-public page is noindex or disallowed; one canonical domain |
| SEO-09 | Editorial guides: one H1, no skipped heading level, visible dates equal the Article dates, every internal link resolves to a route |
| SEO-10 | A listing, company profile, indexable list, landing page or sitemap whose data could not be loaded (unreachable, 429, unexpected answer) is a server error, answered by the proxy as 503 with Retry-After on public addresses, never 200 with noindex; a missing listing stays 404; metadata is in <head> for every user agent |
| SEO-11 | One canonical listing address (any other spelling is a permanent redirect); the JobPosting description is the full visible description and requirements as HTML, never cut short |
| SEO-12 | Sitemap from one feed: real lastmod for listings, category lists, landing pages, guides and company profiles, none for static pages; categories only with an open listing, landing pages only from the threshold |
| SEO-13 | Landing pages: collections defined by recorded facts, employment categories only, never a closed listing or a repeated row, cursor bound to the collection; indexable only from a configurable threshold (3) and only when its listings do not repeat another list exactly, copy unique, later pages noindex and self-canonical, unknown slugs 404, real listings and related links server-rendered |
| SEO-14 | Priority destinations: all eight linked from the footer under their names and at distinct addresses; seven public pages 200, one H1, self-canonical in <head>, unique titles and descriptions, visible introduction, BreadcrumbList on category lists, no JobPosting on lists; Sign In, registration and password help noindex, not disallowed and not in the sitemap; /jobs/graduate-trainee one 308 to the graduate programmes list and unlisted; category lists reachable by plain links with listings in the first response; footer accessible and without horizontal scroll on a phone |
| SEO-15 | Guides (D-72): every listed guide has a page, one h1, no skipped heading level, Article and BreadcrumbList data with dates equal to the visible dates, self-canonical, indexable, in the sitemap; no FAQ markup |
| IDX-01 | Indexing API queue: only pages that carry JobPosting; URL_UPDATED on publication, one URL_DELETED when a job closes in any way; one row per event; newer events supersede unsent ones; a rolled-back decision queues nothing; a queue failure never blocks a decision |
| IDX-02 | Indexing API sending: a verified RS256 service-account assertion with the indexing scope only; quota per Pacific day never exceeded; 429 defers to the next day; 401, 5xx and network errors retried with growing back-off; other 4xx dead with an alert; stale claims recovered; the current listing state wins |
| IDX-03 | Indexing API configuration: off by default and in the base Compose file; the optional overlay is record-only whatever the environment says (owner decision); key only in the worker, read-only; preflight refuses a key others can read; credentials never exposed by an API or a log |
| IDX-04 | SEO monitoring (D-72): Administrators only (contributors, editors, seekers and anonymous refused before anything is read); figures for open and eligible jobs, sitemap and queue; structured-data errors first; no credential in any answer; audited retry of dead or failed rows, 409 for sent or superseded rows, 404 for unknown; retry-all skips superseded addresses |
| IDX-05 | Indexing API deduplication (D-72): an amendment republished with no visible change queues no second URL_UPDATED; a material change does, with a different content hash |
| CAT-01 | Every category schema is a valid JSON Schema 2020-12 document |
| CAT-02 | Every example detail validates against its category schema |
| CAT-03 | Every example validates against the OpenAPI createDraft request body |
| CAT-04 | Negative cases are rejected by the schemas (extra property, bad enum, missing required, bad date/URL/country code) |
| CAT-05 | Common-field applicability matrix enforced by the service (e.g. employment_type only for jobs/internships/graduate programmes) |
| CAT-06 | Cross-field date ordering and conditional rules (clarification < closing ≤ bid opening; cofunding percent only when required; expected start window) |
| CAT-07 | Applicant-payment lint flags fee/deposit wording for non-tender categories and requires reviewer acknowledgement |
| CAT-08 | Currency allow-list and money pairing rules (after OQ-22) |
| SCOPE-01 | No UI/API for deferred capabilities (eligibility, uploads, native applications, candidate search, payments) |
| SCOPE-02 | Copy lint: no 'you qualify', 'guaranteed', 'verified' misuse |
| E2E-01 | Anonymous visitor searches, filters, sees empty state, opens a listing |
| E2E-02 | Listing → source and application destination; wording; no login prompt |
| E2E-03 | Shared slug URL works logged out; unpublished slug 404 |
| E2E-04 | Register → verify → sign in (fake sender) |
| E2E-05 | Sessions list/revoke; delete-account request |
| E2E-06 | Profile onboarding with skippable steps |
| E2E-07 | For You with incomplete and complete profile |
| E2E-08 | Save on one session, sign in on another, retrieve saved |
| E2E-09 | Contributor drafts → Editor approves (a different person) → Editor or Administrator publishes; public sees it |
| E2E-10 | Full public flows at 320/390/768/1440 without horizontal scroll |
| A11Y-01 | axe-core: no serious/critical violations on public pages |
| A11Y-02 | Keyboard-only completion of search, save, register, onboarding |
| A11Y-03 | Visible focus on every interactive element |
| A11Y-04 | Screen-reader semantics: landmarks, headings, labelled forms, error association |
| A11Y-05 | Reduced-motion and zoom/reflow at 200–400% |
| A11Y-06 | Computed contrast of every token text/background pair meets 4.5:1 (3:1 large text) using production token values |
| A11Y-07 | Control borders reach 3:1 and the focus ring reaches 3:1 on every surface; every focusable element shows the focus style |
| A11Y-08 | Computed styles of built pages equal the reference except the documented deviations DEV-01…DEV-04 |
| A11Y-09 | Manual: dialogs (role, name, focus trap/return, Escape), form errors association, live-region announcements, skip link, lang, page titles |
| VIS-01 | Home vs reference at 1440/768/390/320 |
| VIS-02 | Listing row/detail vs reference tokens |
| VIS-03 | Badges/states derived from tokens reviewed and approved |
| VIS-04 | Computed-style check: radius 0 (4px only on buttons, inputs, selects, textareas, D-29), no shadows/gradients anywhere |
| PRE-01 | Preflight settings checks: each unsafe setting fails; local-prod-like findings are warnings; no secret value appears in output |
| PRE-02 | The application database role cannot change schema, audit or history tables, users or migration history; the read-only role can only read; roles have no dangerous attributes |
| PRE-03 | Preflight passes with zero failures against the production-mode stack behind local TLS (headers, cookies, certificate, redirect) |
| PRE-04 | Every operation is protected by a session or on the reviewed public list; protected operations refuse anonymous callers and a missing CSRF token; none answers 5xx to hostile input |
| BAK-01 | Backup is encrypted, a tampered file is refused, the restore matches the source (rows, triggers, indexes) and the application's read paths answer as the application role |
| BAK-02 | Deletions completed after a backup are re-applied after a restore without a second e-mail; staff accounts are skipped |
| MON-01 | Every alert in the catalogue fires and clears under test; the debouncer notifies once; the webhook payload carries only alert fields |
| MON-02 | Job state keeps one bounded row per job; the worker records its jobs |
| EDT-01 | Import creates drafts only (static check of what the importer can reach), reports every bad row, refuses partial writes, cannot approve or verify what it imported |
| EDT-02 | Content health counts match; the separation-of-duties audit finds a deliberately broken row; the staff page is for editors and administrators |
| ACC-01 | Change of e-mail: unavailable without verified delivery, password required, uniform answer for an address in use, single-use link, old address told, staff refused |
| MAIL-09 | Bounce webhook: off without a secret; stale, replayed, wrongly signed, oversized and malformed deliveries are refused; permanent bounces and complaints suppress |
| MAIL-10 | Resend webhook: signature over the raw body, freshness, duplicate events, permanent versus temporary bounces, complaints, size limit, no addresses in logs; Resend SMTP settings checks |
| EMP-01 | Claims: validation, limits, existing-organisation claims, withdrawal; unconfirmed accounts refused |
| EMP-02 | Claim decisions: reviewers only, never one's own claim, verification method and evidence required, rejection reasons |
| EMP-03 | Revoking verification stops posting and hides the profile; revoking a membership ends authority at once |
| EMP-04 | Employers hold only author permissions; no review or publication code; no staff role or admin access |
| EMP-05 | Profile revisions: owners only, frozen, withdrawn when replaced, decided by someone else, public text unchanged until approval |
| EMP-06 | Employer posting through the publishing service: organisation fixed, categories limited, automatic provenance, staff publish |
| EMP-07 | Object-level access: other organisations' listings and ids answer 404; membership re-checked at every action even on direct service calls |
| EMP-08 | Returned work: reasons shown to the employer, reopen and amend, row-version conflicts |
| EMP-09 | Aggregate counters: views and apply clicks per day, windows, saves, only open listings, no personal data |
| NOTIF-01 | Employer notices are written only while delivery is verified; the reminder job records that it saw an unverified state |
| NOTIF-02 | Claim, submission, publication, rejection, amendment and expiry notices reach the creator and the owners only, as active members at the time, and never staff, other recruiters, closed accounts, unconfirmed or suppressed addresses |
| NOTIF-03 | Seven-day reminder: not early, once per recipient per live revision, never for unknown deadlines, other statuses or staff-entered listings; recorded and monitored as the expiry_reminders job |
| NOTIF-04 | A failing or database-erroring notification never blocks or undoes an editorial decision and is logged without addresses or content |
| NOTIF-05 | Concurrent reminder sweeps and concurrent notifications of one transition write each row once |
| NOTIF-06 | Delivery through the existing outbox: success scrubs the payload, a temporary failure retries with back-off, a permanent failure is dead, a suppressed address is never written to; every kind renders with a plain link and no token |
| REPORT-01 | A valid report is accepted for a public listing (also an expired one) and returns a reference; optional fields may be empty; the audit row holds no free text or address; no IP address is stored |
| REPORT-02 | Invalid reason, details, link or e-mail, a non-object or oversized body, and the honeypot are refused or ignored without storing anything; unknown and non-public listings answer alike (404) |
| REPORT-03 | Abuse protection: per-client rate limit, per-listing daily cap, repeats from one client collapse into one open report even under concurrent requests, no CSRF token or cookie needed |
| REPORT-04 | A report never changes a listing: status, version and publishing history are untouched by any number of reports |
| REPORT-05 | Contact e-mail and repeat key are cleared after closure and on account deletion; the history is append-only and the database refuses inconsistent report rows |
| MOD-01 | Only people holding report permissions reach the queue; the generic admin cannot add, edit or delete; the case page escapes reporter text and links only https evidence |
| MOD-02 | Queue ordering and filters (work queue, status, reason, several reports on one listing) and search |
| MOD-03 | Moderation path: investigate, note, escalate, resolve, dismiss, reopen with validated notes, stale-version refusal and a closed report that cannot be worked |
| MOD-04 | Separation of duties: a person who authored, submitted or created the listing cannot resolve, dismiss or act on the listing through its report, but can note and escalate; escalated reports need an Administrator |
| MOD-05 | Listing actions go through the publishing workflow in one transaction (expire, withdraw, take down), are audited and linked to the report, a refused action changes nothing, and two staff acting at once produce one decision |
| STATE-01 | Reporting form: seven labelled reasons, no file input, client-side checks, server errors by field, rate-limit and unreachable messages, honeypot out of reach, axe clean |
| STATE-02 | Loading skeletons announce once and hide decorative blocks; every private data-driven route has a loading file and public routes have none (so 404 and indexing stay correct; checked in a running app: a loading file on `/opportunities/[slug]` turns an unknown listing's 404 into a 200) |
| STATE-04 | Skeleton motion: one opacity pulse on the region (never per block), 1.8 s, declared only under `prefers-reduced-motion: no-preference`; no gradient, no inline style, token colours only; a caller's width or height replaces the default |
| STATE-05 | Home and listing sections wait in their own Suspense boundaries: skeleton while pending, real rows after, an empty state for an empty list, an error with a retry for a failed request (never an empty result), no retry for an invalid filter; one request for data that sections share |
| STATE-06 | Private, employer and staff skeletons render placeholders only (no text, figure, name or e-mail), keep static navigation, collapse to cards below 768px; the listing, detail and home pages keep their metadata and 404 behaviour |
| STATE-03 | Error views: accessible retry that calls reset, focus on the heading, only a reference shown (never error text), global error renders its own document; reporting journey at 320, 390 and desktop widths |
| CAT-01 | The loaded v1 category schemas equal the drafts, the specification pack lists every field and required flag of each, and the pack and OQ-06 stay draft and open |
| BRAND-01 | Central brand configuration, logo assets (only black or white, no effects), Open Graph blocks, structured data and the absence of the former name in public web source |
| BRAND-02 | E-mail identity: sender UPNEXT Careers, reply-to and footer info@upnext.co.zw, branded subjects, plain and HTML bodies without the former name, no invented mailbox |
| BRAND-03 | Metadata and domain: homepage title and description, canonical and sitemap origin, manifest and icons |
| BRAND-04 | Browser checks of the redesigned pages: homepage landmarks and categories, design tokens as computed styles, axe and no horizontal scroll at 320, 390, 768 and 1440 px, contact shows only the official address, the four journeys |
| EMP-10 | Employer HTTP API: authentication, CSRF, validation and the whole journey |
| EMP-11 | Staff screens for claims, profiles, verification and membership revocation run through the services |
| EMP-12 | Public company profile and the listing-page link appear only for verified organisations with an approved profile |
| EMP-13 | Browser: employer journey over HTTP and TLS with axe at four widths, no horizontal scroll |
| EMP-14 | Web units: listing request body, claim, profile and listing forms, view and apply beacon |
| MAIL-11 | Transactional messages are UPNEXT Careers branded, multipart, escaped, free of scripts and of any image except the own-origin logo and verification illustration (D-55); cancelling a deletion request sends a notice |
| EML-01 | Every e-mail kind renders from the shared kit in every variant; HTML and plain text carry the same links; markup is e-mail safe (D-55) |
| EML-02 | Verification and password-reset messages: subjects, expiry from the token policy, token only inside URLs, WCAG contrast of every colour pair |
| EML-03 | No new trigger: the welcome template exists but nothing queues it; employer messages never claim verification; no promised response time; job alerts respect consent |
| EML-04 | Development preview writes every message on synthetic data and refuses production |
| PRF-01 | Profile: private by construction, own account only, no id in any route, not in Django Admin, audit records the change and never its content |
| PRF-02 | Profile validation: limits, unknown and inactive taxonomy values, home place must be a city or province, duplicates folded, clear-on-null |
| PRF-03 | Reset clears the preference fields and keeps the about-you fields; delete removes the row and is idempotent |
| PRF-04 | Account deletion removes the profile, the alert and its ledger and cancels waiting alert mail |
| PRF-05 | CSRF and session are required on every profile and alert write |
| PRF-06 | Staff and other accounts see only their own profile |
| FY-01 | rules-v1 signals and their reason texts, including province hierarchy and qualification equal, higher and lower |
| FY-02 | Exclusions: unpublished, rejected, withdrawn, taken down, expired and past-deadline listings never appear |
| FY-03 | Missing data is never a match and never an exclusion; unknowns are reported |
| FY-04 | Deterministic ordering and tie-breaks; stable paging; each listing once |
| FY-05 | Newest-first fallback for an empty profile or no match, labelled |
| FY-06 | Banned-phrase check: no eligibility or guarantee wording in reasons, unknowns, notes or suggestions |
| ALR-01 | Consent: explicit, recorded with wording version, never pre-ticked; at least one choice; confirmed address; withdrawal recorded |
| ALR-02 | Gate: while delivery is unverified a worker or command pass writes nothing |
| ALR-03 | Digest: only new, open, matching listings; cap and search link; no mail when nothing is new; never twice; schedule respected; dry run writes nothing |
| ALR-04 | Ineligible accounts (suppressed, deletion pending, suspended) get nothing and no backlog later |
| ALR-05 | Message: branded, working links, List-Unsubscribe and one-click headers, scrubbed after sending, dies with the account |
| ALR-06 | Unsubscribe link works without a session, is idempotent, rejects bad tokens and never writes the suppression list |
| SKR-01 | Browser: visitor browsing, registration, profile creation, dashboard |
| SKR-02 | Browser: For you follows preference changes and explains each recommendation; reset and delete fall back |
| SKR-03 | Browser: alerts set up, generated locally, unsubscribed without signing in |
| SKR-04 | Browser: another account cannot read a profile; pages fit and pass axe at 320, 390, 768 and 1440 px |
| PRV-01 | Every personal-looking column is listed in docs/legal/DATA_INVENTORY.md and the inventory names no column that does not exist |
| PRV-02 | No page or legal document claims legal approval |
| PERF-04 | Mobile budgets (LCP, CLS, transfer, script) on a throttled profile for four pages |
| PERF-05 | Load ladder and soak at 24,012 listings: latency and error rate per scenario |
| VIS-05 | Visual-regression baseline is the reference; the allow-list contains only the documented accessibility deviations |
| UI-71-01 | Opportunity page (D-71, DRAFT): compact featured image with a full-size viewer; Apply Now, Save and Share on one line with equal heights; section order with How to apply after Qualifications; empty optional facts hidden |
| UI-71-02 | Visual editor (D-71, DRAFT): bold, italic, underline, lists, links (add, edit, remove), undo and redo, shortcuts, touch targets, plain-text paste, round trip with the stored Markdown subset, sanitising, keyboard docking; published links blue and underlined |
| UI-73-01 | Public design tokens (D-73): body[data-surface=public] redefines every colour, so a stored Dark choice leaves public pages light; workspace and employer pages keep the base tokens; body type, primary button, control border, radius and shadow levels follow the public set |
| UI-73-02 | Public navigation (D-73): header and menu list Find Jobs, Categories, Locations, Career Guides, For Employers; visitors see no Saved or Account tab; /categories, /locations and /guides render; the home page has no illustration and offers keyword, location and Search Jobs; no axe violation at 320 to 1440 px |
| ADS-01 | Job page record (D-74): publication and update dates, the recorded source with an https nofollow link or nothing, the verification label explained with its check date and policy link, the free-webmail note, and titles without a repeated brand |
| ADS-02 | Preflight warns, never blocks, when the place catalogue holds no active location, and passes once seed_taxonomies has run |
| ADS-03 | Discovery without JavaScript (D-74): the server HTML of /opportunities, a category list and the home page holds every listing as a visible link, no loading placeholder, GET search and filter forms and a plain next-page link; an API failure is an error, never an empty list; no Suspense fallback returns on these pages |
| ADS-04 | Category pages (D-74): /categories shows the real open count and newest listings per category from one small request each, says when a category is empty, shows no count when a list failed, and links a published guide; every list links the guides for its category |
| VERSTD-01 | Verification standard (D-75): Verified refused without a method, an evidence note of 20 to 2,000 characters or a recorded source, refused for the author or submitter, employer_account only for portal listings; a confirmed verification record is written; the staff form sends method and evidence and shows field errors |
| VERSTD-02 | Re-verification (D-75): migration 0012 flags exactly the listings Verified before the standard; they keep the label, claim no check date and say they are being checked again; only a verification under the standard or unverifying clears the flag; the operator relationship is disclosed on related listings |
| NAV-01 | Transition skeletons (O-12, D-75): the server HTML of discovery pages is never a skeleton; a pending site-navigation link to a discovery page shows that page's skeleton until it arrives; other links and private routes are unaffected |
| PLACE-01 | Place seeding (O-2, D-75): seeding twice creates nothing the second time, never edits, re-activates or deletes rows, touches no listing; the dry run writes nothing; the read-only place report and the editor match places identically on shared cases |
| INS-01 | Career Insights workflow (D-78): create, save with row version (stale save refused), submit with completeness checks, review start, checklist approval, rejection and return with a note, publication of the approved hash only, material change clears approval, non-material change keeps it, archive; author and reviewer separated in code and by a database trigger; review and event rows append-only |
| INS-02 | Career Insights sanitising (D-78): scripts, handlers, styles, iframes, javascript: and data: addresses and unknown tags are removed on save; links and pictures restricted to https, mailto and the Media Library; plain-text fields refuse markup; the browser renderer builds only its allow-list and never uses dangerouslySetInnerHTML |
| INS-03 | Career Insights permissions (D-78): writers see and edit only their own articles; reviewers and publishers see all; categories need insights.manage; author profiles are one's own or need insights.manage; placement only on live articles; mass-assigned workflow fields are ignored |
| INS-04 | Career Insights public API and pages (D-78): only the live snapshot is public; an old slug answers with the current one and the page redirects permanently; search, tag and later pages are noindex and canonical to /insights; an empty blog or category is noindex; author archives exist only with enough published articles; Article and BreadcrumbList data carry the real publication and update dates |
| INS-05 | Career Insights discovery (D-78): the sitemap lists the Insights home, articles, non-empty categories and author archives only once an article is published, with no query addresses; the home page, category lists and job pages link articles the editors tied to that job category and show nothing when none is |
| INS-06 | Career Insights accessibility and layout (D-78): public pages have no serious or critical axe findings and no horizontal scroll at 320, 390, 768 and 1440 px; the editor toolbar is a labelled toolbar of real buttons with pressed states |
| DUP-01 | Merging a duplicate (D-79): archived as merged with revisions, verification records and history kept; append-only redirect; saved copies moved without doubles; T16 event and audit on both listings; gone from every public list, search and the sitemap; the old address (any case) answers with the kept listing; chains resolve to the end and never to a hidden listing; reruns change nothing; conflicts block; Editors and Administrators only; URL_DELETED queued when indexing records |
| DUP-02 | Duplicate prevention by issuer identifier (D-79): references and addresses normalised (tracking parameters removed, vacancy parameters kept, years are not ids); same reference or specific address is hard in any category when titles are compatible, a warning otherwise; never published directly; confirmed submissions go to review; a second pipeline is refused at publication under the identity locks |
| DUP-03 | Import duplicate prevention (D-79): a row whose reference or specific address is already in the catalogue, or earlier in the same file, is refused; importing the same file twice creates nothing the second time; the importer still reaches no transition but create_draft |
| DUP-04 | Production cleanup command (D-79): the dry run prints both listings, shared identifiers, review notes for every differing fact, the 308 redirect and conflicts, and writes nothing; --apply needs evidence and an Editor or Administrator; reruns report already merged; --scan lists public identifier pairs |
| ADS-05 | Merged address on the web (D-79): the page and the report form permanently redirect an old address to the canonical one, metadata names only the canonical address, JobPosting appears only on the canonical page, unknown addresses stay 404 |
| ADS-06 | Ad eligibility on the job page (D-79): one slot only on an open listing with a description, after the description and outside the action row; none on closed, withdrawn or past-deadline listings; consent withdrawal and leaving the ad page pause Google's requests; nothing touches Google without consent |
| ADS-07 | AdSense ownership and Career Insights (D-79): the google-adsense-account meta tag carries the configured publisher id on public pages in every mode and never on /workspace or /employer; /insights shows every published guide as its main content while no article exists, with no placeholder, no search and no /insights copies |
| ADS-08 | Serving lock and configuration (D-81): with legacy live settings no ad unit renders and the CSP stays strict; the effective mode is off for every configured mode and the privacy page uses it; configuration problems are reported without values; the base address must be an https origin that is not local |
| ADS-09 | Listing ad eligibility (D-81): only open, verified (not pending re-verification), substantial listings; a short description, markup or entities do not count; the slot re-checks the listing; the page renders one slot only for an eligible listing |

## 5. Rules for maintaining this file

1. A new requirement, screen, endpoint or test is added here in the same change that introduces it.
2. A requirement gains a test id before its implementation starts; a failing or missing test blocks the phase gate.
3. OQ ids are removed from a row only when the decision register records the decision.
4. Whether a test exists and has been executed is recorded in §6; full results (commands and outputs) are recorded in phase reports and are never invented.
5. This file is generated: edit `tools/traceability/generate.py` and run `python tools/traceability/generate.py`.

## 6. Implementation status (Phases 1 to 6B)

Only the tests listed here exist. Everything else in §4 is still planned. "executed" means the test was run in this repository's development environment on 2026-10-17 and passed (commands and outputs are in `docs/phase1/PHASE1_REPORT.md` and `docs/phase2/PHASE2_REPORT.md`); it is not a CI claim.

| Test id | Implemented by | Status |
|---|---|---|
| PERM-01 | `apps/api/tests/test_access_registry.py::test_perm_01_initial_roles_are_exactly_three_and_no_publisher` | executed |
| PERM-02 | `apps/api/tests/test_access_registry.py::test_perm_02_future_role_needs_only_a_registry_entry` | executed |
| PERM-03 | `apps/api/tests/test_access_registry.py::test_perm_03_registry_matches_the_permission_matrix_document` | executed |
| SOD-01 | `apps/api/tests/test_access_policy.py::test_sod_01_author_cannot_approve_reject_or_return_even_with_authority` | executed (pure policy; workflow wiring is Phase 2) |
| SOD-02 | `apps/api/tests/test_access_policy.py::test_sod_02_another_editor_or_administrator_can_approve` | executed (pure policy) |
| SOD-04 | `apps/api/tests/test_access_policy.py::test_sod_04_the_approver_may_publish_the_exact_revision` | executed (pure policy) |
| SOD-09 | `apps/api/tests/test_access_policy.py::test_sod_09_administrator_can_publish_someone_elses_approved_listing` | executed (pure policy) |
| SOD-10 | `apps/api/tests/test_access_policy.py::test_sod_10_author_may_publish_only_after_another_person_approved_the_exact_revision` | executed (pure policy) |
| WF-04 | `apps/api/tests/test_access_policy.py::test_material_change_after_approval_invalidates_it` | executed (pure policy; row-level enforcement is Phase 2) |
| DB-01 | `apps/api/tests/test_models.py::test_db_01_primary_keys_are_immutable` | executed on PostgreSQL 18.6 |
| AUTH-03 | `apps/api/tests/test_auth_api.py::test_unknown_email_and_wrong_password_are_indistinguishable` | executed |
| AUTH-04 | `apps/api/tests/test_auth_api.py::test_per_email_failure_limit_returns_429_with_retry_after; ::test_ip_throttle_applies` | executed |
| AUTH-07 | `apps/api/tests/test_auth_api.py::test_session_and_csrf_cookie_settings; ::test_login_success_sets_http_only_session_and_returns_user` | executed |
| AUTH-08 | `apps/api/tests/test_auth_api.py::test_login_requires_csrf_even_for_anonymous_requests` | executed |
| AUTH-12 | `apps/api/tests/test_auth_api.py::test_non_active_accounts_cannot_start_a_session` | executed |
| SEC-01 | `apps/api/tests/test_platform.py::test_security_headers_on_api_responses; apps/web/tests/e2e/foundation.spec.ts (security headers)` | executed |
| SEC-09 | `apps/api/tests/test_platform.py::test_sec_09_logs_are_json_with_request_id_and_no_credentials` | executed |
| OPS-01 | `apps/api/tests/test_platform.py (health tests); apps/web/tests/e2e/foundation.spec.ts (API through proxy)` | executed |
| OPS-02 | `apps/api/tests/test_platform.py::test_request_id_is_generated_and_echoed` | executed |
| A11Y-01 | `apps/web/tests/e2e/foundation.spec.ts (axe on / and /design-system at 390 and 1440)` | executed (public foundation pages only) |
| A11Y-03 | `apps/web/tests/e2e/foundation.spec.ts::the skip link is the first tab stop and focus is visible` | executed (foundation pages) |
| A11Y-05 | `apps/web/tests/e2e/foundation.spec.ts (no horizontal scroll at 320/390/768/1440)` | executed (foundation pages) |
| A11Y-06 | `apps/web/tests/unit/tokens.test.ts::production text pairs meet WCAG 2.2 AA` | executed |
| A11Y-07 | `apps/web/tests/unit/tokens.test.ts::non-text pairs meet 3:1` | executed |
| A11Y-08 | `apps/web/tests/e2e/foundation.spec.ts (reference parity of the primitives)` | executed |
| VIS-02 | `apps/web/tests/e2e/foundation.spec.ts (reference parity: listing row, tags, tabs)` | executed (computed-style parity, not pixel diff) |
| VIS-04 | `apps/web/tests/e2e/foundation.spec.ts (nothing rounded/shadowed/gradient); apps/web/tests/e2e/controls.spec.ts (4px controls at 320/390/768/1440); apps/web/tests/unit/design-guard.test.ts` | executed |
| VIS-05 | `apps/web/tests/unit/tokens.test.ts::the only production deviations are DEV-01…DEV-04` | executed |
| E2E-10 | `apps/web/tests/e2e/foundation.spec.ts; apps/web/tests/e2e/opportunities.spec.ts (no horizontal scroll)` | executed (foundation and catalogue pages) |
| CAT-01 | `tools/check_docs.py (category schemas are valid JSON Schema 2020-12)` | executed |
| CAT-02 | `tools/check_docs.py (examples validate against schemas)` | executed |
| CAT-03 | `tools/check_docs.py (examples validate against the OpenAPI createDraft body)` | executed |
| CAT-04 | `tools/check_docs.py (negative cases are rejected)` | executed |
| OPS-10 | `apps/api/Dockerfile (pip --require-hashes) and apps/web/Dockerfile (npm ci); .github/workflows/ci.yml` | authored; the GitHub Actions run has not been executed in this environment |
| OPS-11 | `npm audit --omit=dev (executed locally: 0 advisories); .github/workflows/ci.yml` | partly executed; pip advisory scan authored for CI |
| OPS-13 | `docker compose run api pytest on PostgreSQL 18.6 + Python 3.14.8 + Django 5.2.18 + psycopg 3.3.6` | executed (task V-01) |
| UT-01 | `apps/web/tests/unit/catalog.test.tsx (formatting never invents facts); apps/api/tests/test_public_api.py::test_detail_has_sanitised_html_sources_and_unknowns_stay_null` | executed |
| UT-02 | `apps/api/tests/test_catalog_units.py::test_slug_format_and_alphabet; apps/api/tests/test_db_invariants.py::test_slug_and_category_are_immutable` | executed |
| UT-06 | `apps/api/tests/test_workflow.py::test_verification_levels_and_methods` | executed |
| UT-07 | `apps/web/tests/unit/catalog.test.tsx (deadline wording); apps/api/tests/test_public_api.py::test_past_deadline_listings_leave_the_default_list_even_before_the_expiry_job` | executed |
| UT-08 | `apps/api/tests/test_catalog_units.py::test_deadline_rules_and_date_only_semantics` | executed against the provisional default P2-03 (OQ-22 still open) |
| UT-09 | `apps/web/tests/e2e/opportunities.spec.ts::the apply link leaves UPNEXT safely and says so` | executed |
| API-01 | `apps/api/tests/test_public_api.py (filters, sort, empty result, anonymous access)` | executed |
| API-02 | `apps/api/tests/test_public_api.py::test_reference_lists` | executed |
| API-03 | `apps/api/tests/test_public_api.py (detail fields, unknowns, contract validation)` | executed |
| API-07 | `apps/api/tests/test_public_api.py::test_paging_through_every_sort_returns_each_listing_once; ::test_tampered_or_foreign_cursors_are_rejected` | executed (stability under inserts is not separately tested) |
| API-08 | `apps/api/tests/test_public_api.py::test_category_filter_and_unknown_category; ::test_unknown_duplicate_and_overlong_parameters_are_rejected` | executed |
| API-09 | `apps/api/tests/test_public_api.py::test_non_public_listings_return_404_by_slug_and_by_guessing` | executed |
| DB-01 | `apps/api/tests/test_db_invariants.py::test_slug_and_category_are_immutable (ids); apps/api/tests/test_models.py` | executed |
| DB-02 | `apps/api/tests/test_db_invariants.py::test_slug_and_category_are_immutable` | executed |
| DB-05 | `apps/api/tests/test_db_invariants.py::test_frozen_revision_content_cannot_be_updated_or_deleted; ::test_only_one_open_revision_and_one_live_revision` | executed |
| IT-01 | `apps/api/tests/test_workflow.py::test_expiry_job_expires_only_past_deadlines_and_is_idempotent; apps/api/tests/test_concurrency.py` | executed |
| WF-01 | `apps/api/tests/test_workflow.py (T01-T07, T09-T15 and V01; T08 is absent by default P2-05)` | executed |
| WF-02 | `apps/api/tests/test_workflow.py::test_unavailable_actions_are_invalid_transitions` | executed (representative pairs, not the full matrix) |
| WF-03 | `apps/api/tests/test_workflow.py::test_submit_returns_every_publish_grade_failure_at_once; apps/api/tests/test_content_validation.py` | executed |
| WF-04 | `apps/api/tests/test_workflow.py::test_tampered_content_after_approval_blocks_publication; ::test_approved_content_cannot_be_edited_and_a_change_needs_a_new_review` | executed |
| WF-05 | `apps/api/tests/test_workflow.py::test_reject_reopen_resubmit_and_approve_by_a_different_person; ::test_return_voids_the_approval` | executed |
| WF-06 | `apps/api/tests/test_workflow.py::test_two_people_are_enough_to_publish; apps/api/tests/test_db_invariants.py` | executed |
| WF-07 | `apps/api/tests/test_workflow.py (amendments); apps/api/tests/test_public_api.py::test_amendment_is_invisible_until_published_and_takedown_is_immediate` | executed |
| WF-08 | `apps/api/tests/test_workflow.py::test_takedown_is_a_single_person_action_with_a_reason; apps/api/tests/test_public_api.py` | executed |
| WF-09 | `apps/api/tests/test_workflow.py::test_stale_row_version_is_a_conflict` | executed |
| WF-10 | `apps/api/tests/test_workflow.py::test_every_transition_writes_history_and_audit_in_the_same_transaction` | executed |
| WF-11 | `apps/api/tests/test_workflow.py (expiry job and manual expire)` | executed |
| WF-12 | `apps/api/tests/test_workflow.py::test_discard_archives_a_never_published_listing; ::test_reject_reopen_resubmit_and_approve_by_a_different_person` | executed |
| WF-14 | `apps/api/tests/test_concurrency.py` | executed (real threads on PostgreSQL 18.6) |
| WF-15 | `apps/api/tests/test_admin.py::test_organisations_can_be_created_by_contributors_but_edited_only_by_editors` | executed (organisation merge is not implemented) |
| WF-16 | `apps/api/tests/test_admin.py::test_every_cms_action_is_audited_with_the_acting_role; apps/api/tests/test_workflow.py` | executed |
| JOB-01 | `apps/api/tests/test_expiry_job.py (scheduled run in the worker, overlap protection, job record and heartbeat, failure handling, monitoring alerts)` | executed |
| SOD-01 | `apps/api/tests/test_workflow.py::test_author_cannot_approve_reject_or_verify_their_own_submission` | executed |
| SOD-02 | `apps/api/tests/test_workflow.py::test_author_cannot_approve_reject_or_verify_their_own_submission` | executed |
| SOD-04 | `apps/api/tests/test_workflow.py::test_two_people_are_enough_to_publish` | executed |
| SOD-05 | `apps/api/tests/test_workflow.py (author_editor and author_admin cases)` | executed |
| SOD-07 | `apps/api/tests/test_db_invariants.py; apps/api/tests/test_admin.py::test_listing_page_is_read_only_and_state_cannot_be_posted` | executed |
| SOD-08 | `apps/api/tests/test_admin.py::test_manage_staff_role_is_audited_and_requires_an_administrator` | executed (command-line route; no role UI by default P2-06) |
| SOD-09 | `apps/api/tests/test_workflow.py::test_administrator_may_approve_and_publish_someone_elses_listing; ::test_author_cannot_approve_reject_or_verify_their_own_submission` | executed |
| SOD-10 | `apps/api/tests/test_workflow.py::test_author_with_publish_authority_publishes_after_another_persons_approval; ::test_author_cannot_publish_an_unapproved_revision` | executed |
| SOD-12 | `apps/api/tests/test_workflow.py::test_author_cannot_approve_reject_or_verify_their_own_submission (security audit events)` | executed |
| SOD-13 | `apps/api/tests/test_concurrency.py; apps/api/opportunities/workflow.py (guards run after the row lock)` | executed |
| VER-01 | `apps/api/tests/test_workflow.py::test_two_people_are_enough_to_publish; apps/web/tests/e2e/opportunities.spec.ts` | executed |
| VER-02 | `apps/api/tests/test_workflow.py::test_verification_levels_and_methods; ::test_verification_needs_an_evidence_note_and_a_staff_role` | executed |
| VER-03 | `apps/api/tests/test_workflow.py::test_approved_content_cannot_be_edited_and_a_change_needs_a_new_review` | executed |
| VER-04 | `apps/api/tests/test_content_validation.py::test_source_rules` | executed |
| VAL-02 | `apps/api/tests/test_catalog_units.py (text normalisation)` | executed |
| VAL-03 | `apps/api/tests/test_catalog_units.py::test_unsafe_urls_are_rejected` | executed |
| VAL-04 | `apps/api/tests/test_catalog_units.py (Markdown XSS corpus); apps/web/tests/unit/catalog.test.tsx::SafeHtml` | executed |
| VAL-05 | `apps/api/tests/test_catalog_units.py (schemas, examples, negative cases)` | executed |
| VAL-06 | `apps/api/tests/test_content_validation.py::test_pairings_are_reported_as_validation_errors_not_database_errors; apps/api/tests/test_db_invariants.py` | executed |
| VAL-07 | `apps/api/tests/test_workflow.py::test_hard_duplicates_block_submit_unless_acknowledged` | executed against the provisional default P2-09 (OQ-08 still open) |
| VAL-08 | `apps/api/tests/test_public_api.py::test_websearch_syntax_and_injection_strings_are_treated_as_text` | executed |
| SEC-04 | `apps/api/tests/test_public_api.py; apps/web/tests/e2e/opportunities.spec.ts` | executed |
| SEC-06 | `apps/api/tests/test_public_api.py::PublicThrottleTests; apps/api/tests/test_admin.py::test_staff_login_is_throttled_and_does_not_reveal_which_part_was_wrong; apps/api/tests/test_auth_api.py` | executed (every throttled endpoint implemented so far) |
| SEC-10 | `apps/api/tests/test_admin.py::test_listing_page_is_read_only_and_state_cannot_be_posted` | executed (no public write endpoints exist yet) |
| AUD-01 | `apps/api/tests/test_db_invariants.py::test_audit_log_is_append_only` | executed (trigger for every role; privilege revocation is a deployment step) |
| CAT-05 | `apps/api/tests/test_content_validation.py::test_category_applicability_matrix` | executed |
| CAT-06 | `apps/api/tests/test_content_validation.py::test_tender_dates_must_be_in_order; apps/api/tests/test_catalog_units.py::test_cross_field_rules` | executed |
| CAT-07 | `apps/api/tests/test_workflow.py::test_applicant_payment_text_needs_an_explicit_reviewer_acknowledgement; ::test_tender_document_fees_are_not_flagged` | executed |
| CAT-08 | `apps/api/tests/test_catalog_units.py::test_email_timezone_currency_and_amounts` | executed against the provisional default P2-03 (OQ-22 still open) |
| E2E-01 | `apps/web/tests/e2e/opportunities.spec.ts (browse, category tabs, search, filters, empty and invalid states, pagination)` | executed (dev stack and production-mode stack in CI) |
| E2E-02 | `apps/web/tests/e2e/opportunities.spec.ts (detail page, sources, apply wording)` | executed |
| E2E-03 | `apps/web/tests/e2e/opportunities.spec.ts (unknown address shows the not-found page); apps/api/tests/test_public_api.py` | executed |
| E2E-09 | `apps/api/tests/test_admin.py (Contributor drafts, Editor approves, publish through the CMS)` | executed with the Django test client, not in a browser |
| AUTH-01 | `apps/api/tests/test_accounts_api.py::test_registering_an_existing_address_looks_identical_and_creates_nothing; ::test_registration_is_accepted_and_queues_a_verification_email` | executed |
| AUTH-02 | `apps/api/tests/test_accounts_api.py::test_verification_activates_the_account_without_signing_in; ::test_bad_tokens_all_fail_the_same_way; ::test_rotating_the_token_key_invalidates_outstanding_tokens` | executed |
| AUTH-05 | `apps/api/tests/test_accounts_api.py::test_reset_request_is_uniform_and_only_queues_mail_for_active_accounts; ::test_reset_confirm_sets_the_password_revokes_every_session_and_notifies; ::test_a_newer_reset_request_invalidates_the_older_link` | executed |
| AUTH-06 | `apps/api/tests/test_accounts_api.py::test_registration_validates_each_field; ::test_password_is_nfkc_normalised_and_argon2_is_the_production_hasher` | executed against the provisional values in P3-03 (OQ-17 still open) |
| AUTH-10 | `apps/api/tests/test_accounts_api.py::test_sessions_are_listed_and_can_be_revoked_individually; apps/web/tests/e2e/accounts-journey.spec.ts` | executed |
| AUTH-11 | `apps/api/tests/test_accounts_api.py::test_change_password_requires_the_current_password_and_keeps_only_this_session; ::test_failed_reauthentication_is_counted_against_the_login_limiter; ::test_deletion_request_needs_the_password_is_idempotent_and_can_be_cancelled` | executed (the password is required every time; there is no 10-minute freshness window) |
| AUTH-13 | `apps/api/tests/test_staff_mfa.py; apps/web/tests/e2e/cms-journey.spec.ts (every staff sign-in)` | executed |
| AUTH-14 | `apps/api/tests/test_staff_mfa.py::test_first_sign_in_enrols_shows_recovery_codes_once_then_opens_the_api; ::test_reset_command_is_audited_ends_sessions_and_forbids_self_reset; ::test_the_secret_is_derived_not_stored_and_a_key_change_resets_devices` | executed |
| AUTH-15 | `apps/api/tests/test_saved.py::test_seeker_sessions_are_idle_7_days_and_absolute_30_days; ::test_staff_sessions_are_idle_30_minutes_and_absolute_8_hours` | executed against the provisional values in P3-03 |
| MAIL-01 | `apps/api/tests/test_accounts_api.py::test_registration_is_accepted_and_queues_a_verification_email (row and token in one transaction)` | executed |
| MAIL-02 | `apps/api/tests/test_outbox.py::test_two_workers_do_not_send_the_same_row_twice` | executed with sequential claims; a concurrent two-process claim test is not written |
| MAIL-03 | `apps/api/tests/test_outbox.py::test_temporary_failures_back_off_and_become_dead_after_the_attempt_limit; ::test_permanent_failure_goes_straight_to_dead_and_retry_revives_it` | executed |
| MAIL-04 | `apps/api/tests/test_outbox.py::test_a_row_stuck_in_sending_is_recovered` | executed |
| MAIL-06 | `apps/api/tests/test_outbox.py (FakeSender, FileSender, disabled default)` | executed for the fake and file adapters; the provider adapter waits for OQ-03 |
| API-06 | `apps/api/tests/test_saved.py::test_saving_is_idempotent_and_listed_with_the_listing; ::test_saved_items_report_availability_as_the_listing_changes; ::test_ids_mode_returns_states_only_and_validates` | executed |
| DB-03 | `apps/api/tests/test_saved.py::test_a_listing_can_be_saved_once_per_user_in_the_database` | executed |
| SEC-03 | `apps/api/tests/test_saved.py::test_saved_lists_are_private_and_filterable_and_paged; apps/api/tests/test_accounts_api.py::test_sessions_are_listed_and_can_be_revoked_individually` | executed for saved items and sessions (profile is not built) |
| SEC-08 | `apps/web/tests/unit/accounts.test.tsx (safeNext); apps/web/tests/e2e/accounts-journey.spec.ts::sign-in only follows safe return addresses` | executed |
| SEC-11 | `apps/api/tests/test_platform.py::test_api_responses_are_marked_noindex` | executed |
| E2E-04 | `apps/web/tests/e2e/accounts-journey.spec.ts (register, confirm by e-mail, sign in)` | executed on a throwaway stack with the file mail spool |
| E2E-05 | `apps/web/tests/e2e/accounts-journey.spec.ts::account settings: name, password, sessions, deletion request` | executed (the request is recorded; execution of deletion is not built) |
| E2E-08 | `apps/web/tests/e2e/accounts-journey.spec.ts::a signed-in person can save and unsave...` | executed in one browser session; retrieval from a second session is covered at API level only |
| A11Y-01 | `apps/web/tests/e2e/accounts-journey.spec.ts (axe on register, sign-in, reset, saved, account)` | executed (account pages) |
| SEO-01 | `apps/web/tests/e2e/seo.spec.ts (canonical, JobPosting, breadcrumb, home site data); apps/web/tests/unit/seo.test.tsx` | executed (Google's rich-result validator was not run: no external access) |
| SEO-02 | `apps/web/tests/e2e/seo.spec.ts::sitemap.xml lists the static pages and exactly the open public listings; apps/api/tests/test_sitemap.py; apps/web/tests/e2e/cms-journey.spec.ts (published listing appears, withdrawn one leaves)` | executed |
| SEO-03 | `apps/web/tests/e2e/seo.spec.ts (robots.txt, noindex on filtered lists, account and one-time-link pages, draft legal pages)` | executed |
| SEO-04 | `apps/web/tests/e2e/cms-journey.spec.ts (withdrawn listing: readable, noindex, no structured data, not in the sitemap); apps/web/tests/e2e/seo.spec.ts` | executed against the provisional defaults P4-02 and P4-03 (OQ-20 still open) |
| SEO-05 | `apps/web/tests/unit/seo.test.tsx` | executed |
| SEO-06 | `apps/web/tests/unit/seo-readiness.test.tsx (list classification, list page metadata, empty categories); apps/web/tests/e2e/seo.spec.ts (indexing rules)` | unit executed; browser test run by CI |
| SEO-07 | `apps/web/tests/unit/seo.test.tsx (JobPosting, pay, places, deadline, Article)` | executed |
| SEO-08 | `apps/web/tests/unit/seo-readiness.test.tsx (robots, sitemap, consistency, private-route guard, one domain); apps/web/tests/e2e/seo.spec.ts` | unit executed; browser test run by CI |
| SEO-09 | `apps/web/tests/unit/seo-readiness.test.tsx (guides, internal link integrity)` | executed |
| SEO-10 | `apps/web/tests/unit/seo-hardening.test.tsx; apps/web/tests/unit/seo-readiness.test.tsx; apps/api/tests/test_edge_unavailable.py; the prod-like Compose stack with the API stopped (docs/engineering/SEO_AUDIT_2026-11.md section 5)` | executed |
| SEO-11 | `apps/web/tests/unit/seo-hardening.test.tsx; apps/web/tests/unit/seo.test.tsx` | executed (Google's Rich Results Test was not run: no external access) |
| SEO-12 | `apps/web/tests/unit/seo-readiness.test.tsx (sitemap.xml source); apps/api/tests/test_collections.py; apps/api/tests/test_sitemap.py` | executed |
| SEO-13 | `apps/api/tests/test_collections.py; apps/web/tests/unit/seo-hardening.test.tsx (organic landing pages)` | executed |
| SEO-14 | `apps/web/tests/unit/sitelinks.test.tsx; apps/web/tests/unit/seo-hardening.test.tsx; apps/web/tests/e2e/sitelinks.spec.ts; apps/web/tests/e2e/landing-pages.spec.ts` | executed |
| SEO-15 | `apps/web/tests/unit/seo-readiness.test.tsx (editorial guides, static sitemap pages); axe and overflow run on the three new guides at 320, 390 and 1280 px` | executed; the axe run used a local production build, not CI |
| IDX-01 | `apps/api/tests/test_indexing.py (what is queued)` | executed with mocked Google answers; nothing was sent to Google |
| IDX-02 | `apps/api/tests/test_indexing.py (sending, credentials and tokens)` | executed with mocked Google answers; nothing was sent to Google |
| IDX-03 | `apps/api/tests/test_indexing.py (configuration checks); apps/api/tests/test_production_compose.py::test_indexing_is_off_without_its_overlay_and_the_key_reaches_only_the_worker` | executed |
| IDX-04 | `apps/api/tests/test_seo_monitoring.py; apps/web/tests/unit/seo-monitoring.test.tsx` | executed with mocked Google answers; nothing was sent to Google |
| IDX-05 | `apps/api/tests/test_seo_monitoring.py (deduplication tests)` | executed with mocked Google answers |
| PRIV-02 | `apps/api/tests/test_deletion.py::test_execution_removes_personal_data_everywhere` | executed (profile tables do not exist yet) |
| PRIV-04 | `apps/web/tests/e2e/seo.spec.ts (Privacy and Terms exist, are linked from the footer, marked as drafts)` | executed for the draft pages; their content is not approved (B-02) |
| PRIV-05 | `apps/api/tests/test_deletion.py (retention tests)` | executed against the provisional windows P4-06 |
| PRIV-06 | `apps/api/tests/test_deletion.py` | executed |
| SEC-12 | `apps/api/tests/test_platform.py (production settings refusals, 24 cases)` | executed |
| MAIL-07 | `apps/api/tests/test_email_provider.py::test_outbox_status_counts_and_alerts; apps/api/notifications/management/commands/run_worker.py (warning log)` | executed for the commands; no alert is delivered to anyone (Phase 6) |
| MAIL-08 | `apps/api/tests/test_email_provider.py (suppression tests)` | executed |
| MAIL-06 | `apps/api/tests/test_email_provider.py (SMTP adapter against a local stub; registry)` | executed against a stub only; no provider adapter exists (OQ-03) |
| A11Y-01 | `apps/web/tests/e2e/a11y.spec.ts (axe on every public and account page at 320, 390, 768 and 1440)` | executed |
| A11Y-02 | `apps/web/tests/e2e/a11y.spec.ts (keyboard: skip link, focus indicators, search, form submission)` | executed for the flows listed; a full keyboard-only walk of every flow was not done |
| A11Y-03 | `apps/web/tests/e2e/a11y.spec.ts::the skip link is first and every tab stop shows a focus indicator` | executed |
| A11Y-04 | `apps/web/tests/e2e/a11y.spec.ts (structure, labels, error association, autocomplete); no screen reader was used` | partly executed |
| A11Y-05 | `apps/web/tests/e2e/a11y.spec.ts (no horizontal scroll at four widths; 400% reflow)` | executed |
| PERF-01 | `tools/perf/synthetic_load.sql and tools/perf/measure.py (24,012 listings, 72,000 saved rows); results in docs/phase4/acceptance/perf-before.txt and perf-after.txt` | executed on a scratch database in the development container (not representative hardware) |
| PRE-01 | `apps/api/tests/test_preflight.py (settings findings)` | executed |
| PRE-02 | `apps/api/tests/test_preflight.py (real PostgreSQL roles: data rights only, read-only role, attributes, provisioning refusals)` | executed |
| PRE-03 | `apps/api/core/preflight.py via `manage.py check_production_config --url` in infrastructure/compose/compose.tls.yaml; CI job tls-rehearsal` | executed locally (0 failures, 2 warnings: no provider, no contact address); not run against a real deployment |
| PRE-04 | `apps/api/tests/test_endpoint_review.py` | executed |
| BAK-01 | `infrastructure/backup/rehearse.sh; apps/api/tests/test_operations.py (restore_check); output in docs/phase5/acceptance/backup-rehearsal-small.txt` | executed locally on a small dataset; no off-server storage exists |
| BAK-02 | `apps/api/tests/test_operations.py (reapply_deletions)` | executed |
| MON-01 | `apps/api/tests/test_operations.py (alerts, debouncer, webhook with a stub opener)` | executed; nothing was delivered to a real channel |
| MON-02 | `apps/api/tests/test_operations.py (job records, worker)` | executed |
| EDT-01 | `apps/api/tests/test_content_ops.py (importer)` | executed |
| EDT-02 | `apps/api/tests/test_content_ops.py (health, audit, staff page)` | executed |
| ACC-01 | `apps/api/tests/test_email_change.py; apps/web/tests/unit/accounts.test.tsx; apps/web/tests/e2e/accounts-journey.spec.ts test 9` | executed with the file mail backend on throwaway stacks; no real provider |
| EMP-01 | `apps/api/tests/test_employers.py (claims)` | executed |
| EMP-02 | `apps/api/tests/test_employers.py (decisions)` | executed |
| EMP-03 | `apps/api/tests/test_employers.py (revocation)` | executed |
| EMP-04 | `apps/api/tests/test_employers.py (permissions); apps/api/tests/test_access_registry.py` | executed |
| EMP-05 | `apps/api/tests/test_employers.py (profiles); apps/api/tests/test_employer_admin.py` | executed |
| EMP-06 | `apps/api/tests/test_employers.py (posting)` | executed |
| EMP-07 | `apps/api/tests/test_employers.py; apps/api/tests/test_employer_api.py (404 for other ids)` | executed |
| EMP-08 | `apps/api/tests/test_employers.py (returned work); apps/api/tests/test_employer_api.py` | executed |
| EMP-09 | `apps/api/tests/test_employers.py (analytics); apps/api/tests/test_employer_api.py (beacon)` | executed |
| NOTIF-01 | `apps/api/tests/test_employer_notifications.py::test_nothing_is_queued_while_delivery_is_unverified` | executed |
| NOTIF-02 | `apps/api/tests/test_employer_notifications.py (claims, the whole listing journey, members who left)` | executed |
| NOTIF-03 | `apps/api/tests/test_employer_notifications.py (seven-day reminders, the worker and monitoring)` | executed |
| NOTIF-04 | `apps/api/tests/test_employer_notifications.py (failure isolation)` | executed |
| NOTIF-05 | `apps/api/tests/test_employer_notifications_concurrency.py` | executed (real threads on PostgreSQL) |
| NOTIF-06 | `apps/api/tests/test_employer_notifications.py (delivery, rendering)` | executed |
| REPORT-01 | `apps/api/tests/test_reports_public.py (accepted, audit, privacy)` | executed |
| REPORT-02 | `apps/api/tests/test_reports_public.py (validation, honeypot, hidden listings)` | executed |
| REPORT-03 | `apps/api/tests/test_reports_public.py (rate limit, cap, repeats); apps/api/tests/test_reports_concurrency.py` | executed (real threads on PostgreSQL) |
| REPORT-04 | `apps/api/tests/test_reports_public.py::test_a_report_never_changes_the_listing` | executed |
| REPORT-05 | `apps/api/tests/test_reports_public.py (purge, account deletion, append-only, constraints)` | executed |
| MOD-01 | `apps/api/tests/test_reports_admin.py (access, case page)` | executed |
| MOD-02 | `apps/api/tests/test_reports_admin.py (queue, filters, ordering)` | executed |
| MOD-03 | `apps/api/tests/test_reports_moderation.py; apps/api/tests/test_reports_admin.py (actions)` | executed |
| MOD-04 | `apps/api/tests/test_reports_moderation.py (separation of duties, escalation); apps/api/tests/test_reports_admin.py` | executed |
| MOD-05 | `apps/api/tests/test_reports_moderation.py (listing actions); apps/api/tests/test_reports_concurrency.py; apps/api/tests/test_reports_admin.py` | executed |
| STATE-01 | `apps/web/tests/unit/reports-and-states.test.tsx (ReportForm); apps/web/tests/e2e/report-journey.spec.ts` | unit executed; e2e runs in CI |
| STATE-02 | `apps/web/tests/unit/reports-and-states.test.tsx (loading placeholders); apps/web/tests/unit/skeleton-system.test.tsx (route wiring)` | executed |
| STATE-04 | `apps/web/tests/unit/skeleton-system.test.tsx (motion, primitives)` | executed |
| STATE-05 | `apps/web/tests/unit/skeleton-system.test.tsx (home page states, listing page results)` | executed |
| STAFFTEAM-01 | `apps/api/tests/test_staff_team.py (invitation tests; audit and outbox hygiene)` | executed |
| STAFFTEAM-02 | `apps/api/tests/test_staff_team.py (acceptance and expiry tests)` | executed |
| STAFFTEAM-03 | `apps/api/tests/test_staff_team.py::test_only_administrators_reach_staff_management; ::test_unsafe_requests_need_csrf_and_a_seeker_id_is_not_a_profile` | executed |
| STAFFTEAM-04 | `apps/api/tests/test_staff_team.py (role change tests)` | executed |
| STAFFTEAM-05 | `apps/api/tests/test_staff_team.py (suspension, sessions, recovery tests)` | executed |
| STAFFTEAM-06 | `apps/api/tests/test_staff_team.py::test_nobody_removes_their_own_access_and_the_last_administrator_is_protected; ::test_two_administrators_cannot_both_demote_each_other_away` | executed |
| STAFFTEAM-07 | `apps/api/tests/test_staff_team.py::test_removal_deactivates_without_deleting_listings_or_audit_history; ::test_cancelling_an_invitation_voids_the_link_and_a_removed_person_can_be_reinstated` | executed |
| STAFFTEAM-08 | `apps/api/tests/test_staff_team.py (list and profile tests); apps/web/tests/unit/team-and-images.test.tsx` | executed |
| IMG-01 | `apps/api/tests/test_listing_images.py (validation tests)` | executed |
| IMG-02 | `apps/api/tests/test_listing_images.py (normalisation tests)` | executed |
| IMG-03 | `apps/api/tests/test_listing_images.py (storage tests)` | executed |
| IMG-04 | `apps/api/tests/test_listing_images.py (upload API tests)` | executed |
| IMG-05 | `apps/api/tests/test_listing_images.py (attach, replace, remove tests)` | executed |
| IMG-06 | `apps/api/tests/test_listing_images.py::test_unattached_uploads_are_swept_after_a_day_but_attached_ones_stay` | executed |
| IMG-07 | `apps/api/tests/test_listing_images.py (public output tests)` | executed |
| IMG-08 | `apps/web/tests/unit/team-and-images.test.tsx` | executed |
| MEDIA-01 | `apps/api/tests/test_media_library.py` | executed |
| MEDIA-02 | `apps/api/tests/test_media_library.py; apps/web/tests/unit/media-and-verification.test.tsx` | executed |
| ANLY-01 | `apps/api/tests/test_staff_analytics.py (counting and bot tests)` | executed |
| ANLY-02 | `apps/api/tests/test_staff_analytics.py (window, bucket and time-zone tests)` | executed |
| ANLY-03 | `apps/api/tests/test_staff_analytics.py (table and per-listing tests)` | executed |
| ANLY-04 | `apps/api/tests/test_staff_analytics.py (permission, cache, query and retention tests); apps/web/tests/unit/analytics.test.tsx` | executed |
| DUP-01 | `apps/api/tests/test_duplicate_detection.py` | executed |
| DUP-02 | `apps/api/tests/test_duplicate_detection.py; apps/web/tests/unit/job-editor.test.ts` | executed |
| VERIFY-01 | `apps/api/tests/test_verification_switch.py; apps/api/tests/test_workflow.py` | executed |
| VERIFY-02 | `apps/api/tests/test_verification_switch.py; apps/web/tests/unit/media-and-verification.test.tsx` | executed |
| TRUST-01 | `apps/api/tests/test_trusted_devices.py (trust, cookie, expiry, limit tests)` | executed |
| TRUST-02 | `apps/api/tests/test_trusted_devices.py (recognition tests)` | executed |
| TRUST-03 | `apps/api/tests/test_trusted_devices.py (staff 24-hour tests)` | executed |
| TRUST-04 | `apps/api/tests/test_trusted_devices.py (revocation tests)` | executed |
| TRUST-05 | `apps/api/tests/test_trusted_devices.py (Account → Security, logout and expiry tests)` | executed |
| TRUST-06 | `apps/web/tests/unit/trusted-devices.test.tsx` | executed |
| STATE-06 | `apps/web/tests/unit/skeleton-system.test.tsx (private and staff skeletons, route wiring); apps/web/tests/unit/seo-readiness.test.tsx` | executed |
| STATE-03 | `apps/web/tests/unit/reports-and-states.test.tsx (error views); apps/web/tests/e2e/report-journey.spec.ts (320, 390, 1440)` | unit executed; e2e runs in CI |
| CAT-01 | `apps/api/tests/test_category_specifications.py` | executed |
| BRAND-01 | `apps/web/tests/unit/brand.test.ts; apps/web/tests/unit/tokens.test.ts; apps/web/tests/unit/design-guard.test.ts` | executed |
| BRAND-02 | `apps/api/tests/test_brand_email.py; apps/api/tests/test_alerts.py (message branding); apps/api/tests/test_email_provider.py` | executed |
| BRAND-03 | `apps/web/tests/unit/seo.test.tsx; apps/web/tests/e2e/seo.spec.ts` | unit executed; e2e executed locally and in CI |
| BRAND-04 | `apps/web/tests/e2e/foundation.spec.ts; apps/web/tests/e2e/a11y.spec.ts; apps/web/tests/e2e/controls.spec.ts; apps/web/tests/e2e/seo.spec.ts; the four journey specs` | executed locally against a production build and in CI |
| EMP-10 | `apps/api/tests/test_employer_api.py` | executed |
| EMP-11 | `apps/api/tests/test_employer_admin.py; apps/api/tests/test_employer_demo_command.py` | executed |
| EMP-12 | `apps/api/tests/test_employer_api.py (public profile)` | executed |
| EMP-13 | `apps/web/tests/e2e/employer-journey.spec.ts; apps/web/tests/e2e/a11y.spec.ts` | executed in CI on the production-mode and TLS stacks; see the Phase 6A report for the local run |
| EMP-14 | `apps/web/tests/unit/employer.test.tsx` | executed |
| MAIL-10 | `apps/api/tests/test_resend_webhook.py (Resend/Svix signature, replay, duplicates, bounce semantics, config checks)` | executed with locally computed signatures only; no real Resend request |
| MAIL-11 | `apps/api/tests/test_brand_email.py (branded multipart messages, deletion-cancelled notice)` | executed |
| EML-01 | `apps/api/tests/test_email_design.py::test_every_kind_renders_in_every_variant; ::test_html_and_text_carry_the_same_links; ::test_markup_is_email_safe; ::test_only_verification_has_an_illustration` | executed; real Gmail, Outlook and Apple Mail rendering is not verified |
| EML-02 | `apps/api/tests/test_email_design.py::test_verification_message; ::test_password_reset_message; ::test_text_colours_meet_wcag_aa` | executed |
| EML-03 | `apps/api/tests/test_email_design.py::test_welcome_message_exists_but_nothing_queues_it; ::test_employer_messages_never_claim_verification; ::test_nothing_promises_a_response_time; ::test_job_alert_respects_consent_and_unsubscribes` | executed |
| EML-04 | `apps/api/tests/test_email_design.py::test_preview_command_writes_every_message_and_refuses_production; tools/email_preview_screenshots.mjs` | executed; 360 captures, no overflow at 760, 375 and 320 px |
| MAIL-09 | `apps/api/tests/test_email_provider.py (signed feed)` | executed against the neutral format; no provider's own format exists |
| PRF-01 | `apps/api/tests/test_profiles.py (own account only, no route by id, not in the admin, audit without content)` | executed |
| PRF-02 | `apps/api/tests/test_profiles.py (validation, taxonomy, home place, duplicates, null)` | executed |
| PRF-03 | `apps/api/tests/test_profiles.py (reset, delete)` | executed |
| PRF-04 | `apps/api/tests/test_profiles.py::test_account_deletion_removes_the_profile_the_alert_and_its_ledger; apps/api/tests/test_alerts.py::test_pending_messages_die_with_the_account` | executed |
| PRF-05 | `apps/api/tests/test_profiles.py::test_profile_needs_a_session_and_csrf; apps/api/tests/test_alerts.py::test_alert_endpoints_need_a_session_csrf_and_valid_input; apps/api/tests/test_endpoint_review.py` | executed |
| PRF-06 | `apps/api/tests/test_profiles.py (cross-account and staff tests)` | executed |
| UT-03 | `apps/api/tests/test_profiles.py (limits and clear-on-null); apps/web/tests/unit/seeker.test.tsx` | executed |
| UT-04 | `apps/api/tests/test_foryou.py (signals, ordering, determinism)` | executed |
| UT-05 | `apps/api/tests/test_foryou.py::test_nothing_in_the_feed_ever_claims_eligibility; apps/web/tests/unit/seeker.test.tsx (recommended row)` | executed |
| API-04 | `apps/api/tests/test_profiles.py` | executed |
| API-05 | `apps/api/tests/test_foryou.py` | executed |
| FY-01 | `apps/api/tests/test_foryou.py (signals, hierarchy, qualification)` | executed |
| FY-02 | `apps/api/tests/test_foryou.py::test_unpublished_rejected_closed_and_expired_listings_are_never_recommended; ::test_a_listing_past_its_deadline_is_excluded_even_before_the_expiry_job_runs` | executed |
| FY-03 | `apps/api/tests/test_foryou.py::test_missing_listing_data_is_never_a_match_and_never_an_exclusion` | executed |
| FY-04 | `apps/api/tests/test_foryou.py (ties, paging)` | executed |
| FY-05 | `apps/api/tests/test_foryou.py (fallback tests)` | executed |
| FY-06 | `apps/api/tests/test_foryou.py::test_nothing_in_the_feed_ever_claims_eligibility` | executed |
| ALR-01 | `apps/api/tests/test_alerts.py (consent tests)` | executed |
| ALR-02 | `apps/api/tests/test_alerts.py (gate tests)` | executed |
| ALR-03 | `apps/api/tests/test_alerts.py (digest tests)` | executed |
| ALR-04 | `apps/api/tests/test_alerts.py::test_ineligible_accounts_get_nothing_and_no_backlog_when_they_return` | executed |
| ALR-05 | `apps/api/tests/test_alerts.py (message tests)` | executed with the file and fake senders only; nothing was sent to a provider |
| ALR-06 | `apps/api/tests/test_alerts.py (unsubscribe tests)` | executed |
| SKR-01 | `apps/web/tests/e2e/seeker-journey.spec.ts (tests 1 to 3, 5)` | executed locally (no Docker here) and wired into CI |
| SKR-02 | `apps/web/tests/e2e/seeker-journey.spec.ts (tests 4 and 8)` | executed locally and wired into CI |
| SKR-03 | `apps/web/tests/e2e/seeker-journey.spec.ts (tests 6 and 7)` | executed locally and wired into CI |
| SKR-04 | `apps/web/tests/e2e/seeker-journey.spec.ts (tests 9 and 10)` | executed locally and wired into CI |
| PRV-01 | `apps/api/tests/test_data_inventory.py` | executed |
| PRV-02 | `apps/api/tests/test_data_inventory.py (no legal-approval claims)` | executed |
| PERF-04 | `apps/web/tests/e2e/mobile-budget.spec.ts` | executed locally on a throttled desktop Chromium; not a real phone |
| PERF-05 | `tools/perf/load.py, soak.sh; results in docs/phase5/acceptance/` | executed locally on resource-limited containers; not representative of the VPS |
| E2E-10 | `apps/web/tests/e2e/a11y.spec.ts (all public and account pages at four widths)` | executed |
| UI-71-01 | `apps/web/tests/unit/job-view.test.tsx; apps/web/tests/unit/accounts.test.tsx (SaveToggle icon); apps/web/tests/unit/ad-rules.test.ts` | executed; layout also measured in Chromium at 320, 360, 390, 430, 768 and 1280 px (one line, equal heights, no horizontal overflow) |
| UI-71-02 | `apps/web/tests/unit/rich-text.test.ts; apps/web/tests/unit/rich-text-editor.test.tsx; apps/api/tests/test_catalog_units.py (underline, XSS corpus)` | executed; the editor was also driven in Chromium on desktop and with touch emulation; a real phone keyboard was not available (the keyboard lift was tested with a simulated visual viewport) |
| UI-73-01 | `apps/web/tests/e2e/foundation.spec.ts; apps/web/tests/e2e/controls.spec.ts; apps/web/tests/unit/tokens.test.ts; apps/web/tests/unit/design-guard.test.ts` | executed against a local production build with the demo data; not CI |
| UI-73-02 | `apps/web/tests/e2e/mobile-menu.spec.ts; apps/web/tests/e2e/a11y.spec.ts; apps/web/tests/e2e/sitelinks.spec.ts; apps/web/tests/e2e/seo.spec.ts; apps/web/tests/unit/mobile-menu.test.tsx` | executed against a local production build with the demo data; not CI |
| ADS-01 | `apps/web/tests/unit/job-view.test.tsx (About this listing; listing titles never repeat the brand)` | executed; also rendered against live listing data at 390 and 1280 px with axe |
| ADS-02 | `apps/api/tests/test_preflight.py (empty place catalogue)` | executed |
| ADS-03 | `apps/web/tests/unit/server-html.test.tsx; apps/web/tests/unit/skeleton-system.test.tsx (no fallback on discovery pages); apps/web/tests/unit/sitelinks.test.tsx` | executed; also checked with JavaScript disabled in Chromium against a local production build on live data |
| ADS-04 | `apps/web/tests/unit/category-pages.test.tsx` | executed; rendered with axe at 390 and 1280 px |
| VERSTD-01 | `apps/api/tests/test_verification_standard.py; apps/api/tests/test_verification_switch.py; apps/web/tests/unit/media-and-verification.test.tsx` | executed |
| VERSTD-02 | `apps/api/tests/test_verification_standard.py; apps/web/tests/unit/job-view.test.tsx (verification standard, operator disclosure)` | executed |
| NAV-01 | `apps/web/tests/unit/pending-navigation.test.tsx; apps/web/tests/unit/server-html.test.tsx` | executed; also in Chromium against a local production build with a delayed API |
| PLACE-01 | `apps/api/tests/test_place_seeding.py; apps/api/tests/test_place_match.py; apps/web/tests/unit/job-editor.test.ts (shared cases)` | executed |
| INS-01 | `apps/api/tests/test_insights.py` | executed |
| INS-02 | `apps/api/tests/test_insights.py; apps/web/tests/unit/insights.test.tsx (renderer)` | executed |
| INS-03 | `apps/api/tests/test_insights.py; apps/api/tests/test_endpoint_review.py` | executed |
| INS-04 | `apps/api/tests/test_insights.py; apps/web/tests/unit/insights.test.tsx; apps/web/tests/unit/seo-readiness.test.tsx (public route list)` | executed |
| INS-05 | `apps/web/tests/unit/insights.test.tsx (sitemap); apps/web/tests/unit/category-pages.test.tsx; apps/web/tests/unit/server-html.test.tsx` | executed |
| INS-06 | `docs/editorial/CAREER_INSIGHTS_CMS.md §9 (axe-core and layout run in Chromium on a local stack with fictional data)` | executed manually; not in CI |
| DUP-01 | `apps/api/tests/test_listing_merge.py` | executed |
| DUP-02 | `apps/api/tests/test_listing_merge.py; apps/api/tests/test_duplicate_detection.py` | executed |
| DUP-03 | `apps/api/tests/test_listing_merge.py; apps/api/tests/test_content_ops.py` | executed |
| DUP-04 | `apps/api/tests/test_listing_merge.py` | executed |
| ADS-05 | `apps/web/tests/unit/listing-merge.test.tsx` | executed; the 308 single hop also checked over HTTP against a local production build |
| ADS-06 | `apps/web/tests/unit/listing-merge.test.tsx; apps/web/tests/unit/ads.test.tsx` | executed |
| ADS-07 | `apps/web/tests/unit/adsense.test.ts; apps/web/tests/unit/insights.test.tsx` | executed; /insights also rendered at 390 px against a local production build |
| ADS-08 | `apps/web/tests/unit/ad-serving-lock.test.tsx; apps/web/tests/unit/ads.test.tsx; apps/web/tests/unit/adsense.test.ts` | executed |
| ADS-09 | `apps/web/tests/unit/ad-serving-lock.test.tsx; apps/web/tests/unit/listing-merge.test.tsx` | executed |
