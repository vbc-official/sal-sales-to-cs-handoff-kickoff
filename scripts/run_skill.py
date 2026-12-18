#!/usr/bin/env python3
"""Python runner and input validator for sal-sales-to-cs-handoff-kickoff."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "364",
  "slug": "sal-sales-to-cs-handoff-kickoff",
  "title": "Seamless Sales-to-Customer-Success Handoff and Kickoff Calls",
  "description": "Standardizes the internal Sales-to-CS handoff packet and external customer kickoff call so new customers experience zero context loss and reach first value rapidly.",
  "category": "Sales, CRM & Customer Success",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Signed Order Form & SOW",
      "detail": "Purchased SKUs, seat/usage limits, SLA tier, and contracted deliverables."
    },
    {
      "field": "MEDDPICC & Discovery Notes",
      "detail": "Quantified pain, success metrics, key stakeholders, and political dynamics."
    },
    {
      "field": "Known Risks & Promises",
      "detail": "Any custom commitments, technical caveats, or pending feature expectations."
    },
    {
      "field": "Onboarding Playbook & Timeline",
      "detail": "Standard 30/60/90-day implementation milestones and customer prerequisites."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Complete the Mandatory CRM Handoff Packet",
      "actions": [
        "Require the AE to populate the Handoff Summary (Why They Bought, Success Metrics, Risks, Stakeholders) before Closed-Won approval.",
        "Attach the signed Order Form, SOW, and links to key discovery/demo recordings."
      ]
    },
    {
      "stepTitle": "Hold a 20-Minute Internal Sales-to-CS Sync",
      "actions": [
        "Review stakeholder personalities, Champion strength, and any verbal expectations set during negotiation.",
        "Assign the onboarding owner and confirm whether technical prerequisites (data exports, SSO) are ready."
      ]
    },
    {
      "stepTitle": "Send Warm Introduction and Pre-Kickoff Prep",
      "actions": [
        "Have the AE introduce the CSM via email within 24 hours of signature, confirming the kickoff date.",
        "Send a lightweight pre-work checklist (2-3 items max) so kickoff time is spent on strategy, not admin."
      ]
    },
    {
      "stepTitle": "Run the Outcome-Focused Kickoff Call",
      "actions": [
        "Open by validating the customer's stated business goals and success metrics from the sales cycle.",
        "Align on the 30/60/90-day project plan, named owners on both sides, and weekly check-in cadence."
      ]
    },
    {
      "stepTitle": "Log Baseline and Track Time-to-First-Value",
      "actions": [
        "Send a structured kickoff recap with confirmed milestone dates and shared workspace links.",
        "Track days from signature to First Value Milestone against segment SLA targets."
      ]
    }
  ],
  "rules": [
    "Handoff Completeness Gate: Finance/Ops does not finalize Closed-Won commission credit without a completed Handoff Packet.",
    "Warm Intro SLA: <= 24 business hours from contract signature; Kickoff Call held within <= 5 business days.",
    "Time-to-First-Value (TTFV) = Date of First Production Value Milestone - Contract Signature Date."
  ],
  "pitfalls": [
    "Throwing signed contracts over the wall to CS with empty CRM notes, forcing customers to repeat discovery.",
    "Letting AEs make undocumented verbal promises during closing that Implementation cannot deliver.",
    "Treating kickoff as a dry software training session instead of an executive alignment meeting."
  ],
  "checklist": [
    "Completed Sales-to-CS Handoff Packet in CRM (goals, metrics, risks, stakeholders).",
    "20-minute internal handoff sync notes and assigned implementation owner.",
    "Warm AE-to-CSM introduction email and pre-kickoff checklist.",
    "30/60/90-day Mutual Onboarding Plan confirmed on the kickoff call."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
