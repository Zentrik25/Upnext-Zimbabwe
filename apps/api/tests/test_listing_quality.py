"""Read-only listing quality report (D-81): finds thin, unverified, unsourced and past-deadline listings, writes nothing."""

from __future__ import annotations

import io
import json
from datetime import timedelta

from django.core.management import call_command
from django.utils import timezone

from accounts.models import User
from opportunities import quality, workflow
from opportunities.models import Opportunity
from tests.factories import STANDARD, World, published

LONG = (
    "Plans field visits, records findings and reports to the programme lead every week. " * 9
)  # > 600 chars


SHORT = "Stores clerk wanted in Gweru. Send a CV and certified copies of certificates to the HR office."


def by_slug(slug: str | None) -> quality.Finding:
    return next(f for f in quality.audit() if f.slug == slug)


def test_visible_length_counts_rendered_text_not_markup() -> None:
    assert quality.visible_length(None) == 0
    assert quality.visible_length("**Bold** and _plain_") == len("Bold and plain")
    assert quality.visible_length("- one\n- two") == len("one two")


def test_a_short_unverified_listing_is_thin_and_not_ad_eligible(
    db: None, world: World, people: dict[str, User]
) -> None:
    opp = published(world, people["author"], people["editor"], description_md=SHORT, requirements_md=None)
    finding = by_slug(opp.slug)
    assert "thin" in finding.problems and "not_verified" in finding.problems
    assert finding.ad_eligible is False


def test_a_long_verified_open_listing_is_ad_eligible(db: None, world: World, people: dict[str, User]) -> None:
    opp = published(world, people["author"], people["editor"], description_md=LONG)
    workflow.set_verification(people["admin"], opp.pk, verified=True, **STANDARD)
    finding = by_slug(opp.slug)
    assert "thin" not in finding.problems and "not_verified" not in finding.problems
    assert finding.ad_eligible is True
    assert quality.summary(quality.audit())["ad_eligible"] == 1


def test_reverification_pending_blocks_ads(db: None, world: World, people: dict[str, User]) -> None:
    opp = published(world, people["author"], people["editor"], description_md=LONG)
    workflow.set_verification(people["admin"], opp.pk, verified=True, **STANDARD)
    Opportunity.objects.filter(pk=opp.pk).update(reverification_required=True)
    finding = by_slug(opp.slug)
    assert finding.problems.count("reverification_required") == 1
    assert finding.ad_eligible is False


def test_a_passed_deadline_on_a_published_listing_is_reported(
    db: None, world: World, people: dict[str, User]
) -> None:
    # A published revision is frozen by a database trigger, so time moves instead of the deadline.
    opp = published(world, people["author"], people["editor"], description_md=LONG)
    later = timezone.now() + timedelta(days=4000)
    finding = next(f for f in quality.audit(now=later) if f.slug == opp.slug)
    assert "past_deadline" in finding.problems and finding.ad_eligible is False


def test_free_webmail_and_missing_deadline_are_facts_for_review(
    db: None, world: World, people: dict[str, User]
) -> None:
    opp = published(
        world,
        people["author"],
        people["editor"],
        description_md=LONG,
        deadline_at=None,
        application_method="email",
        application_url=None,
        application_email="recruitment.office@gmail.com",
    )
    problems = by_slug(opp.slug).problems
    assert "free_webmail" in problems and "no_deadline" in problems


def test_the_command_reports_and_changes_nothing(db: None, world: World, people: dict[str, User]) -> None:
    opp = published(world, people["author"], people["editor"], description_md=SHORT)
    before = list(Opportunity.objects.values_list("pk", "status", "row_version", "updated_at"))
    out = io.StringIO()
    call_command("listing_quality_report", "--json", stdout=out)
    data = json.loads(out.getvalue())
    assert data["summary"]["public_listings"] == 1
    assert data["listings"][0]["slug"] == opp.slug and data["listings"][0]["ad_eligible"] is False
    text = io.StringIO()
    call_command("listing_quality_report", "--only-problems", stdout=text)
    assert (opp.slug or "-") in text.getvalue() and "Nothing was changed." in text.getvalue()
    assert list(Opportunity.objects.values_list("pk", "status", "row_version", "updated_at")) == before
