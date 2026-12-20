"""Read-only listing quality report (D-81). Changes nothing; see opportunities/quality.py."""

from __future__ import annotations

import json
from dataclasses import asdict
from typing import Any

from django.core.management.base import BaseCommand, CommandParser

from opportunities import quality


class Command(BaseCommand):
    help = "Report public listings that are past their deadline, unverified, thin or unsourced (read-only)."

    def add_arguments(self, parser: CommandParser) -> None:
        parser.add_argument("--json", action="store_true", help="machine-readable output")
        parser.add_argument("--only-problems", action="store_true", help="omit listings with no finding")

    def handle(self, *args: Any, **options: Any) -> None:
        findings = quality.audit()
        shown = [f for f in findings if f.problems] if options["only_problems"] else findings
        if options["json"]:
            rows = [{**asdict(f), "ad_eligible": f.ad_eligible} for f in shown]
            self.stdout.write(json.dumps({"summary": quality.summary(findings), "listings": rows}, indent=2))
            return
        for f in shown:
            flags = ", ".join(f.problems) or "ok"
            ad = "ad-eligible" if f.ad_eligible else "no ads"
            self.stdout.write(
                f"{f.status:<9} {f.category:<19} {f.text_length:>5} chars  {ad:<11} {f.slug}  [{flags}]"
            )
        s = quality.summary(findings)
        found = json.dumps(s["problems"])
        self.stdout.write(
            f"\n{s['public_listings']} public listings, {s['published']} published, "
            f"{s['ad_eligible']} would qualify for an advertisement (min {s['min_text']} characters). "
            f"Findings: {found}. Nothing was changed."
        )
