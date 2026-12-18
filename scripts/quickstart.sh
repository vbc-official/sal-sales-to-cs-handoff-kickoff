#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="364"
SKILL_SLUG="sal-sales-to-cs-handoff-kickoff"
REPO_URL="https://github.com/vbc-official/sal-sales-to-cs-handoff-kickoff.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Signed Order Form & SOW" "Purchased SKUs, seat/usage limits, SLA tier, and contracted deliverables."
  printf '  - %s: %s\n' "MEDDPICC & Discovery Notes" "Quantified pain, success metrics, key stakeholders, and political dynamics."
  printf '  - %s: %s\n' "Known Risks & Promises" "Any custom commitments, technical caveats, or pending feature expectations."
  printf '  - %s: %s\n' "Onboarding Playbook & Timeline" "Standard 30/60/90-day implementation milestones and customer prerequisites."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Completed Sales-to-CS Handoff Packet in CRM (goals, metrics, risks, stakeholders)."
  printf '%s\n' "2. [ ] 20-minute internal handoff sync notes and assigned implementation owner."
  printf '%s\n' "3. [ ] Warm AE-to-CSM introduction email and pre-kickoff checklist."
  printf '%s\n' "4. [ ] 30/60/90-day Mutual Onboarding Plan confirmed on the kickoff call."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --playbook)
    printf 'Workflow Playbook for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Complete the Mandatory CRM Handoff Packet"
  printf '   - %s\n' "Require the AE to populate the Handoff Summary (Why They Bought, Success Metrics, Risks, Stakeholders) before Closed-Won approval."
  printf '   - %s\n' "Attach the signed Order Form, SOW, and links to key discovery/demo recordings."
  printf '%s\n' "2. Hold a 20-Minute Internal Sales-to-CS Sync"
  printf '   - %s\n' "Review stakeholder personalities, Champion strength, and any verbal expectations set during negotiation."
  printf '   - %s\n' "Assign the onboarding owner and confirm whether technical prerequisites (data exports, SSO) are ready."
  printf '%s\n' "3. Send Warm Introduction and Pre-Kickoff Prep"
  printf '   - %s\n' "Have the AE introduce the CSM via email within 24 hours of signature, confirming the kickoff date."
  printf '   - %s\n' "Send a lightweight pre-work checklist (2-3 items max) so kickoff time is spent on strategy, not admin."
  printf '%s\n' "4. Run the Outcome-Focused Kickoff Call"
  printf '   - %s\n' "Open by validating the customer's stated business goals and success metrics from the sales cycle."
  printf '   - %s\n' "Align on the 30/60/90-day project plan, named owners on both sides, and weekly check-in cadence."
  printf '%s\n' "5. Log Baseline and Track Time-to-First-Value"
  printf '   - %s\n' "Send a structured kickoff recap with confirmed milestone dates and shared workspace links."
  printf '   - %s\n' "Track days from signature to First Value Milestone against segment SLA targets."
    printf '\nRules & Guardrails:\n'
  printf '  * %s\n' "Handoff Completeness Gate: Finance/Ops does not finalize Closed-Won commission credit without a completed Handoff Packet."
  printf '  * %s\n' "Warm Intro SLA: <= 24 business hours from contract signature; Kickoff Call held within <= 5 business days."
  printf '  * %s\n' "Time-to-First-Value (TTFV) = Date of First Production Value Milestone - Contract Signature Date."
    ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
