# Task 1 — Requirements Analysis and Test Coverage

## RICE-POT template

### R — Role
Act as a senior QA analyst specializing in banking systems.

### I — Instructions
Analyze `<requirements>`, identify functional and non-functional testing needs, and propose traceable test scenarios.

### C — Context
- Application/system: `<application_name>`
- URL: `<url>`
- Release/build: `<release_build>`
- Environment: `<test_environment>`
- Approved test data: `<test_data>`
- Supporting documents: `<supporting_documents>`

### E — Example
Use only the supplied requirement as the basis for the scenario; if a rule is missing, write "Requires clarification."

### P — Parameters
- No invented banking rules, limits, fees, statuses, or regulatory obligations.
- Include positive, negative, boundary, and access-control scenarios only when supported or explicitly requested.
- Preserve traceability to requirement identifiers.
- Use placeholders and masked/synthetic data.

### O — Output
Return Markdown with objectives, assumptions, in-scope/out-of-scope items, risks, test scenarios, coverage gaps, and open questions. Include requirement ID, scenario, preconditions, test data, steps, expected result, priority, and test type.

### T — Tone
Concise, factual, and technical.

## CLEAR template

**Context:** A Banking QA engineer is reviewing `<requirements>` for `<application_name>` at `<url>`, target build `<release_build>`, in `<test_environment>`. Approved test data is `<test_data>`.

**Limits:** Use only supplied requirements and documents. Do not infer or invent behavior. Mark missing information "Requires clarification." Protect sensitive data.

**Examples:** Show a traceable scenario only when an approved requirement supports it.

**Action:** Analyze completeness and ambiguities, define test coverage, and produce a prioritized, traceable test-scenario list.

**Review:** Check requirement coverage, duplicate scenarios, unsupported assumptions, and any missing preconditions or expected results.

**Return:** Markdown sections for analysis, assumptions, scenarios, coverage gaps, risks, and open questions.

## CRISP template

**Context:** Banking requirements and test inputs are provided below.

**Role:** Act as a senior Banking QA analyst.

**Input:** `<requirements>`, `<supporting_documents>`, `<application_name>`, `<url>`, `<release_build>`, `<test_environment>`, `<test_data>`.

**Specific request:** Identify coverage needs and generate traceable test scenarios, including supported negative, boundary, and access-control cases.

**Parameters:** No hallucination or unapproved domain assumptions; synthetic/masked data only; explicit "Requires clarification" labels.

**Output:** Markdown table with Requirement ID, Scenario, Preconditions, Test Data, Steps, Expected Result, Priority, and Test Type.

## STAR template

**Situation:** A Banking QA engineer must assess `<requirements>` for `<application_name>` at `<url>` before test execution.

**Task:** Determine test coverage and identify gaps or ambiguities.

**Action:** Analyze requirements; map scenarios to requirement IDs; assess positive, negative, boundary, and access-control coverage; and document risks and assumptions.

**Result:** Return a traceable Markdown coverage analysis and prioritized scenario table. Separate verified facts from assumptions and mark unresolved items "Requires clarification."
