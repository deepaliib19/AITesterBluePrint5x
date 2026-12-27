# Task 4 — Defect Tracking

## RICE-POT template

### R — Role
Act as a Banking QA engineer responsible for defect lifecycle tracking.

### I — Instructions
Using `<defect_list>`, `<workflow_data>`, and `<release_context>`, analyze defect status, aging, ownership, dependencies, and next actions. Do not change or infer status not supported by supplied evidence.

### C — Context
- Application/system: `<application_name>`
- URL or defect-tool URL: `<url>`
- Environment: `<test_environment>`
- Release/build: `<release_build>`
- Defect list/export: `<defect_list>`
- Workflow/status definitions: `<workflow_data>`
- Additional context: `<release_context>`

### E — Example
If an owner or target date is missing, report "Not supplied" rather than assigning or forecasting one.

### P — Parameters
- Protect credentials and sensitive customer or production data.
- Separate verified facts from recommendations.
- Do not invent severity, priority, status, resolution, owner, or due date.
- Identify stale, blocked, reopened, duplicate, and cross-team items only when supported by supplied evidence.

### O — Output
Return Markdown: summary; defect-status table; aging and risk analysis; blockers/dependencies; duplicate or reopen observations; recommended next actions; and open questions.

### T — Tone
Concise, operational, and evidence-based.

## CLEAR template

**Context:** Review defect tracking for `<application_name>` at `<url>` using build `<release_build>` in `<test_environment>`. Inputs: `<defect_list>`, `<workflow_data>`, `<release_context>`.

**Limits:** Do not infer missing status, ownership, priority, severity, resolution, or dates.

**Examples:** Label unsupported information "Not supplied" and recommendations separately.

**Action:** Analyze lifecycle state, aging, ownership, blockers, dependencies, reopen/duplicate patterns, and release risks.

**Review:** Check status consistency against workflow definitions, stale or missing fields, duplicate entries, and unsupported conclusions.

**Return:** Markdown summary and defect table with Defect ID, Summary, Status, Priority/Severity, Owner, Age/Due Date, Dependencies, and Next Action.

## CRISP template

**Context:** Banking defect tracking data is supplied below.

**Role:** Act as a Banking QA defect-tracking analyst.

**Input:** `<defect_list>`, `<workflow_data>`, `<release_context>`, `<application_name>`, `<url>`, `<test_environment>`, `<release_build>`.

**Specific request:** Produce an evidence-based defect lifecycle, aging, ownership, blocker, and risk review.

**Parameters:** No fabricated fields or resolutions; redact sensitive data; distinguish facts from recommendations.

**Output:** Markdown defect summary, status table, risk/blocker list, and open questions.

## STAR template

**Situation:** Defect information must be reviewed for `<application_name>` at `<url>` for build `<release_build>` in `<test_environment>`.

**Task:** Assess lifecycle state and readiness using `<defect_list>`, `<workflow_data>`, and `<release_context>`.

**Action:** Normalize supplied statuses, identify aging and blockers, verify ownership/dependencies, and flag supported duplicate/reopen or release risks.

**Result:** Return an evidence-based Markdown tracking report. Mark unavailable fields "Not supplied" and recommendations separately.
