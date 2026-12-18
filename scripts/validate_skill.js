#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
