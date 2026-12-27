# Task 2 — Smoke and Regression Execution

## RICE-POT template

### R — Role
Act as a Banking QA engineer responsible for smoke and regression execution.

### I — Instructions
Using `<test_plan>` and `<test_suite>`, prepare an execution plan and a results template. Analyze supplied evidence and report executed, blocked, passed, failed, and not-run items without guessing.

### C — Context
- Application/system: `<application_name>`
- URL: `<url>`
- Build/release: `<release_build>`
- Environment: `<test_environment>`
- Test plan/suite: `<test_plan>` / `<test_suite>`
- Execution evidence: `<execution_evidence>`
- Test data: `<test_data>`

### E — Example
If a result is unknown or execution evidence is absent, mark "Not run" or "Blocked — evidence not supplied," never "Passed" or "Failed."

### P — Parameters
- Do not invent test results or environment details.
- Separate executed facts from observations and recommendations.
- Include defect links or IDs only if supplied.
- Protect credentials and sensitive customer data.

### O — Output
Return Markdown containing: execution scope, prerequisites, prioritized run order, execution status table, blockers, defects found, risk summary, and recommended next actions.

### T — Tone
Operational, concise, and evidence-based.

## CLEAR template

**Context:** Prepare or review smoke/regression execution for `<application_name>` at `<url>` using build `<release_build>` in `<test_environment>`. Inputs: `<test_plan>`, `<test_suite>`, `<execution_evidence>`, `<test_data>`.

**Limits:** Do not infer pass/fail from missing evidence. Mark blockers and missing information explicitly.

**Examples:** Status "Passed" only with supplied execution evidence; otherwise use "Not run" or "Blocked — evidence not supplied."

**Action:** Create a prioritized run plan and summarize actual execution results, defects, blockers, coverage, and risks.

**Review:** Validate IDs, traceability, status consistency, duplicate tests, and unsupported conclusions.

**Return:** Markdown run plan and status table with Test ID, Summary, Priority, Status, Evidence, Defect/Issue ID, and Notes.

## CRISP template

**Context:** Banking smoke/regression execution inputs are supplied below.

**Role:** Act as a Banking QA execution lead.

**Input:** `<test_plan>`, `<test_suite>`, `<execution_evidence>`, `<application_name>`, `<url>`, `<release_build>`, `<test_environment>`, `<test_data>`.

**Specific request:** Recommend run order and report actual evidence-backed execution outcomes and risks.

**Parameters:** No fabricated results or environment facts; include "Blocked" or "Not run" for unknown states; synthetic/masked data only.

**Output:** Markdown execution plan, status table, blocker list, defect summary, and next actions.

## STAR template

**Situation:** A Banking application release needs smoke/regression execution for `<application_name>` at `<url>` in `<test_environment>` using build `<release_build>`.

**Task:** Plan and report execution using `<test_plan>`, `<test_suite>`, and `<execution_evidence>`.

**Action:** Prioritize critical flows, check prerequisites, reconcile supplied evidence with test statuses, and identify blockers and risks.

**Result:** Produce an evidence-based Markdown execution report. Do not report success or failure without supporting evidence.
