import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
