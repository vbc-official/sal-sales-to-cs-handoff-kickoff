# Seamless Sales-to-Customer-Success Handoff and Kickoff Calls (Bàn giao liền mạch từ Sales sang Customer Success và họp Kickoff hiệu quả)

> **Category / Danh mục:** Sales, CRM & Customer Success | **Repository:** `vbc-official/sal-sales-to-cs-handoff-kickoff` | **License:** MIT

- **EN:** Standardizes the internal Sales-to-CS handoff packet and external customer kickoff call so new customers experience zero context loss and reach first value rapidly.
- **VI:** **Bàn giao liền mạch từ Sales sang Customer Success và họp Kickoff hiệu quả** - Chuẩn hóa bộ hồ sơ bàn giao nội bộ từ Sales sang CS cùng kịch bản họp khởi động với khách hàng để không thất thoát ngữ cảnh và giúp khách đạt giá trị đầu tiên nhanh nhất.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Seamless Sales-to-Customer-Success Handoff and Kickoff Calls** (**Bàn giao liền mạch từ Sales sang Customer Success và họp Kickoff hiệu quả**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Closing a new B2B customer and transitioning ownership from the Account Executive to Customer Success and Implementation.
- Fixing post-sale customer frustration caused by repeating discovery questions already answered during sales.
- Shortening Time-to-First-Value (TTFV) and preventing early 90-day onboarding stalls.

**Sample Prompts (EN / VI):**
- *"Use `sal-sales-to-cs-handoff-kickoff` to execute Seamless Sales-to-Customer-Success Handoff and Kickoff Calls for my current project."*
- *"Áp dụng skill `sal-sales-to-cs-handoff-kickoff` (Bàn giao liền mạch từ Sales sang Customer Success và họp Kickoff hiệu quả) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Seamless Sales-to-Customer-Success Handoff and Kickoff Calls."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Never ask a new customer to re-explain why they bought; CS must arrive at kickoff fluent in the sales context.
- Anchor onboarding on the customer's quantified business outcomes, not just technical setup checkboxes.
- Keep the AE warmly involved through the kickoff introduction before cleanly transferring day-to-day authority to the CSM.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Signed Order Form & SOW** | Purchased SKUs, seat/usage limits, SLA tier, and contracted deliverables. |
| **MEDDPICC & Discovery Notes** | Quantified pain, success metrics, key stakeholders, and political dynamics. |
| **Known Risks & Promises** | Any custom commitments, technical caveats, or pending feature expectations. |
| **Onboarding Playbook & Timeline** | Standard 30/60/90-day implementation milestones and customer prerequisites. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Signed Order Form & SOW": "<Purchased SKUs, seat/usage limits, SLA tier, and>",
  "MEDDPICC & Discovery Notes": "<Quantified pain, success metrics, key stakeholde>",
  "Known Risks & Promises": "<Any custom commitments, technical caveats, or pe>",
  "Onboarding Playbook & Timeline": "<Standard 30/60/90-day implementation milestones >"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Complete the Mandatory CRM Handoff Packet
  - Require the AE to populate the Handoff Summary (Why They Bought, Success Metrics, Risks, Stakeholders) before Closed-Won approval.
  - Attach the signed Order Form, SOW, and links to key discovery/demo recordings.

### Step 2: Hold a 20-Minute Internal Sales-to-CS Sync
  - Review stakeholder personalities, Champion strength, and any verbal expectations set during negotiation.
  - Assign the onboarding owner and confirm whether technical prerequisites (data exports, SSO) are ready.

### Step 3: Send Warm Introduction and Pre-Kickoff Prep
  - Have the AE introduce the CSM via email within 24 hours of signature, confirming the kickoff date.
  - Send a lightweight pre-work checklist (2-3 items max) so kickoff time is spent on strategy, not admin.

### Step 4: Run the Outcome-Focused Kickoff Call
  - Open by validating the customer's stated business goals and success metrics from the sales cycle.
  - Align on the 30/60/90-day project plan, named owners on both sides, and weekly check-in cadence.

### Step 5: Log Baseline and Track Time-to-First-Value
  - Send a structured kickoff recap with confirmed milestone dates and shared workspace links.
  - Track days from signature to First Value Milestone against segment SLA targets.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Handoff Completeness Gate: Finance/Ops does not finalize Closed-Won commission credit without a completed Handoff Packet.
- Warm Intro SLA: <= 24 business hours from contract signature; Kickoff Call held within <= 5 business days.
- Time-to-First-Value (TTFV) = Date of First Production Value Milestone - Contract Signature Date.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Throwing signed contracts over the wall to CS with empty CRM notes, forcing customers to repeat discovery.
- [!] Letting AEs make undocumented verbal promises during closing that Implementation cannot deliver.
- [!] Treating kickoff as a dry software training session instead of an executive alignment meeting.

### Verification Checklist
- [ ] Completed Sales-to-CS Handoff Packet in CRM (goals, metrics, risks, stakeholders).
- [ ] 20-minute internal handoff sync notes and assigned implementation owner.
- [ ] Warm AE-to-CSM introduction email and pre-kickoff checklist.
- [ ] 30/60/90-day Mutual Onboarding Plan confirmed on the kickoff call.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/sal-sales-to-cs-handoff-kickoff.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\sal-sales-to-cs-handoff-kickoff` (Windows) or `~/.gemini/config/plugins/sal-sales-to-cs-handoff-kickoff` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/sal-sales-to-cs-handoff-kickoff/` into `.agents/skills/sal-sales-to-cs-handoff-kickoff` or `.claude/skills/sal-sales-to-cs-handoff-kickoff`.

### Repository Layout / Cấu trúc tệp
```text
sal-sales-to-cs-handoff-kickoff/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/sal-sales-to-cs-handoff-kickoff/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
