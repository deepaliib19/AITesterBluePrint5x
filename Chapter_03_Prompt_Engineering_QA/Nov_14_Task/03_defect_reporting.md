# Task 3 — Defect Reproduction and Reporting

## RICE-POT template

### R — Role
Act as a senior Banking QA engineer writing a reproducible, developer-ready defect report.

### I — Instructions
Use only `<defect_observation>` and supplied evidence. Reproduce or assess reproducibility if provided; otherwise mark it unknown. Separate facts from assumptions.

### C — Context
- Application/system: `<application_name>`
- URL: `<url>`
- Build/release: `<release_build>`
- Environment: `<test_environment>`
- Observation: `<defect_observation>`
- Evidence: `<attachments>`
- Requirement/expected behavior: `<requirement_or_expected_behavior>`
- Test data: `<test_data>`

### E — Example
When no exact validation text or environment detail is supplied, say "Not supplied" or "Requires clarification" instead of guessing.

### P — Parameters
- No real credentials or sensitive customer data.
- Label provisional severity/priority and rationale.
- Distinguish observed behavior from inference.
- Include reproducibility only when supplied or verified.

### O — Output
Return Markdown: title; environment; preconditions; test data; steps; expected result; actual result; reproducibility; evidence/attachments; severity and rationale; and open questions.

### T — Tone
Concise, factual, neutral, and developer-friendly.

## CLEAR template

**Context:** Create a defect report for `<application_name>` at `<url>` from `<defect_observation>`. Build: `<release_build>`; environment: `<test_environment>`; expected behavior: `<requirement_or_expected_behavior>`; evidence: `<attachments>`; test data: `<test_data>`.

**Limits:** Do not invent exact messages, fields, environment facts, reproducibility, or impact.

**Examples:** "Not supplied" for missing details and "Provisional" for severity.

**Action:** Organize the facts into a reproducible report and identify missing information needed for triage.

**Review:** Verify steps are ordered and reproducible, observed and expected behavior are separated, and no sensitive data is exposed.

**Return:** Markdown defect report plus an open-information checklist.

## CRISP template

**Context:** A Banking defect observation and available evidence are supplied.

**Role:** Act as a senior Banking QA defect analyst.

**Input:** `<application_name>`, `<url>`, `<release_build>`, `<test_environment>`, `<defect_observation>`, `<attachments>`, `<requirement_or_expected_behavior>`, `<test_data>`.

**Specific request:** Draft a concise, reproducible defect report and provisional triage assessment.

**Parameters:** Mark missing facts "Not supplied"; never invent impact or validation text; separate observations from assumptions.

**Output:** Markdown defect report with numbered reproduction steps and a final open-questions section.

## STAR template

**Situation:** A QA engineer observed `<defect_observation>` in `<application_name>` at `<url>` using build `<release_build>` in `<test_environment>`.

**Task:** Produce a developer-ready report based on supplied evidence and approved expected behavior.

**Action:** Normalize facts, remove sensitive data, write numbered steps, state observed versus expected behavior, assess supplied reproducibility, and propose provisional severity.

**Result:** Return a concise Markdown defect report, leaving missing environment or impact details explicit.
