"""Read-only listing quality audit (D-81): which public listings fall short of the content standard.

It never writes. For every publicly visible listing (published, expired or withdrawn: what the public detail
endpoint can serve) it reports the facts an editor needs to correct, withdraw or leave a listing alone:

- ``past_deadline``: published, but its deadline has passed (the expiry job has not moved it yet);
- ``not_verified``: no editorial verification label;
- ``reverification_required``: verified before the standard (D-75) and not re-checked;
- ``thin``: fewer than ``MIN_TEXT`` visible characters of description and qualifications, the floor the web
  uses before a job page may carry an advertisement (``apps/web/src/lib/ad-eligibility.ts``);
- ``no_source``: no recorded source on the live revision;
- ``no_deadline``: a job, internship or graduate programme with no closing date (legitimate; worth a check);
- ``free_webmail``: applications go to a free webmail address (a fact for review, never proof of a scam).

Amending, withdrawing or merging stays with an editor, through the normal workflow; nothing changes here.
"""

from __future__ import annotations

import html
import re
from dataclasses import dataclass, field
from datetime import datetime

from django.utils import timezone

from catalog import markdown

from .models import ListingStatus, OpportunityVersion, VerificationLevel, VersionState

MIN_TEXT = 600  # keep equal to AD_MIN_LISTING_TEXT in apps/web/src/lib/ad-eligibility.ts
JOB_LIKE = {"jobs", "internships", "graduate-programmes"}
FREE_WEBMAIL = re.compile(
    r"@(gmail|googlemail|yahoo|ymail|outlook|hotmail|live|icloud|aol|proton(mail)?)\.", re.I
)
_TAG = re.compile(r"<[^>]+>")
_ENTITY = re.compile(r"&[#a-z0-9]+;", re.I)


def visible_length(markdown_source: str | None) -> int:
    """Characters a reader sees once the Markdown subset is rendered: tags dropped, whitespace collapsed."""
    if not markdown_source:
        return 0
    rendered = markdown.render(markdown_source)
    text = _ENTITY.sub(" ", html.unescape(_TAG.sub(" ", rendered)))
    return len(" ".join(text.split()))


@dataclass
class Finding:
    slug: str
    status: str
    category: str
    title: str
    organisation: str
    text_length: int
    problems: list[str] = field(default_factory=list)

    @property
    def ad_eligible(self) -> bool:
        blocking = {"past_deadline", "not_verified", "reverification_required", "thin"}
        return self.status == ListingStatus.PUBLISHED and not blocking.intersection(self.problems)


def audit(now: datetime | None = None) -> list[Finding]:
    """Every publicly visible listing with its problems (an empty list means none was found)."""
    now = now or timezone.now()
    versions = (
        OpportunityVersion.objects.filter(
            state=VersionState.PUBLISHED,
            live_for__status__in=[ListingStatus.PUBLISHED, ListingStatus.EXPIRED, ListingStatus.WITHDRAWN],
        )
        .select_related("opportunity", "opportunity__category", "organisation")
        .prefetch_related("sources")
        .order_by("opportunity__slug")
    )
    findings: list[Finding] = []
    for version in versions:
        opportunity = version.opportunity
        length = visible_length(version.description_md) + visible_length(version.requirements_md)
        problems: list[str] = []
        published = opportunity.status == ListingStatus.PUBLISHED
        if published and version.deadline_at and version.deadline_at <= now:
            problems.append("past_deadline")
        if opportunity.verification_level == VerificationLevel.NOT_VERIFIED:
            problems.append("not_verified")
        elif opportunity.reverification_required:
            problems.append("reverification_required")
        if length < MIN_TEXT:
            problems.append("thin")
        if not version.sources.all():
            problems.append("no_source")
        if opportunity.category.code in JOB_LIKE and version.deadline_at is None:
            problems.append("no_deadline")
        if version.application_email and FREE_WEBMAIL.search(version.application_email):
            problems.append("free_webmail")
        findings.append(
            Finding(
                slug=opportunity.slug or "",
                status=opportunity.status,
                category=opportunity.category.code,
                title=version.title,
                organisation=version.organisation.name,
                text_length=length,
                problems=problems,
            )
        )
    return findings


def summary(findings: list[Finding]) -> dict[str, object]:
    counts: dict[str, int] = {}
    for finding in findings:
        for problem in finding.problems:
            counts[problem] = counts.get(problem, 0) + 1
    published = [f for f in findings if f.status == ListingStatus.PUBLISHED]
    return {
        "public_listings": len(findings),
        "published": len(published),
        "ad_eligible": sum(1 for f in published if f.ad_eligible),
        "problems": dict(sorted(counts.items())),
        "min_text": MIN_TEXT,
    }
