# Task 5 — Test-Case Design and Maintenance

## RICE-POT template

### R — Role
Act as a senior Banking QA engineer responsible for test-case design and maintenance.

### I — Instructions
Using `<requirements>`, `<existing_test_suite>`, and `<change_context>`, create or update traceable test cases. Identify duplicates, obsolete cases, coverage gaps, and recommended maintenance actions.

### C — Context
- Application/system: `<application_name>`
- URL: `<url>`
- Environment: `<test_environment>`
- Release/build: `<release_build>`
- Requirements: `<requirements>`
- Existing test suite: `<existing_test_suite>`
- Change context: `<change_context>`
- Approved test data: `<test_data>`

### E — Example
If an existing test covers the supplied requirement, avoid duplicating it unless the change requires distinct coverage.

### P — Parameters
- Use placeholders and synthetic/masked data.
- Do not invent business rules, limits, statuses, validation messages, or workflows.
- Mark unsupported behavior "Requires clarification."
- Include supported positive, negative, boundary, and access-control coverage.

### O — Output
Return Markdown: coverage and maintenance summary; create/update/retire recommendations; and a test-case table with Test Case ID, Requirement ID, Summary, Preconditions, Test Data, Steps, Expected Result, Priority, Test Type, and Status.

### T — Tone
Clear, concise, auditable, and technical.

## CLEAR template

**Context:** Design or maintain test cases for `<application_name>` at `<url>` using build `<release_build>` in `<test_environment>`. Inputs: `<requirements>`, `<existing_test_suite>`, `<change_context>`, `<test_data>`.

**Limits:** Do not invent requirements or behavior; mark unclear details "Requires clarification."

**Examples:** Reference existing coverage instead of creating duplicates when the supplied suite already covers a requirement.

**Action:** Analyze requirements and changes, map coverage, design or update tests, and recommend obsolete or duplicate test retirement.

**Review:** Check traceability, distinctness, observable expected results, preconditions, test data, and maintenance actions.

**Return:** Markdown maintenance summary and test-case table.

## CRISP template

**Context:** Banking requirements, change context, and an existing test suite are supplied below.

**Role:** Act as a Banking QA test-design engineer.

**Input:** `<requirements>`, `<existing_test_suite>`, `<change_context>`, `<application_name>`, `<url>`, `<test_environment>`, `<release_build>`, `<test_data>`.

**Specific request:** Create/update traceable test cases and identify gaps, duplicates, and obsolete coverage.

**Parameters:** No unapproved domain assumptions or real/sensitive data; unsupported behavior marked "Requires clarification."

**Output:** Markdown coverage/maintenance analysis and test-case table.

## STAR template

**Situation:** Requirements or changes for `<application_name>` at `<url>` need test coverage review and suite maintenance.

**Task:** Design or update test cases using `<requirements>`, `<existing_test_suite>`, `<change_context>`, and `<test_data>`.

**Action:** Trace requirements, avoid duplicates, add supported positive/negative/boundary/access-control cases, and recommend obsolete or redundant coverage updates.

**Result:** Return an auditable Markdown test-case design and maintenance report. Leave unspecified behavior for clarification.
