# Task 5 — Reconciliation and Data Integrity

## RICE-POT template

### R — Role
Act as a Banking QA engineer specializing in reconciliation and data integrity.

### I — Instructions
Using `<reconciliation_rules>`, `<source_data>`, `<target_data>`, and `<expected_tolerance>`, prepare or execute a reconciliation assessment. List matched, unmatched, duplicate, missing, and variance items supported by evidence.

### C — Context
- Application/system: `<application_name>`
- URL or system location: `<url>`
- Environment: `<test_environment>`
- Reconciliation rules/specification: `<reconciliation_rules>`
- Source data/extract: `<source_data>`
- Target data/extract: `<target_data>`
- Expected tolerance or rounding rules: `<expected_tolerance>`

### E — Example
Do not calculate or state a mismatch unless source, target, keys, rules, and expected tolerance are supplied.

### P — Parameters
- Use synthetic or masked datasets; never expose real account or customer identifiers.
- Do not invent balances, counts, keys, currencies, or rounding rules.
- Explain join/key assumptions and preserve evidence.
- Mark ambiguous or insufficient input "Requires clarification."

### O — Output
Return Markdown with scope, rules, key/field mapping, reconciliation procedure, evidence-backed summary, variance/unmatched data, root-cause hypotheses only if evidence supports them, risks, and open questions.

### T — Tone
Precise, auditable, and factual.

## CLEAR template

**Context:** Perform a reconciliation assessment for `<application_name>` using `<url>` in `<test_environment>`. Rules: `<reconciliation_rules>`; source: `<source_data>`; target: `<target_data>`; tolerance: `<expected_tolerance>`.

**Limits:** No invented records or tolerance rules. Mask sensitive identifiers and credentials.

**Examples:** State "Requires clarification" if keys or rules are missing.

**Action:** Define the reconciliation method, key/field mapping, matching logic, variance handling, and evidence-backed results.

**Review:** Check totals, record counts, duplicate handling, null/format handling, currency/rounding assumptions, and audit traceability.

**Return:** Markdown procedure and reconciliation table with Source Key, Target Key, Source Value, Target Value, Variance, Classification, and Evidence.

## CRISP template

**Context:** Banking source and target reconciliation inputs are supplied below.

**Role:** Act as a Banking QA reconciliation analyst.

**Input:** `<reconciliation_rules>`, `<source_data>`, `<target_data>`, `<expected_tolerance>`, `<application_name>`, `<url>`, `<test_environment>`.

**Specific request:** Plan or assess reconciliation and identify matched, unmatched, duplicate, missing, and variance records supported by evidence.

**Parameters:** Synthetic/masked data only; no assumed keys or arithmetic rules; distinguish fact, calculation, and open question.

**Output:** Markdown reconciliation procedure, summary, record/variance table, risk section, and open questions.

## STAR template

**Situation:** Banking data from source `<source_data>` must be reconciled against target `<target_data>` for `<application_name>` at `<url>`.

**Task:** Apply approved `<reconciliation_rules>` and `<expected_tolerance>` in `<test_environment>`.

**Action:** Confirm keys and field mapping, perform or describe matching and variance calculations, preserve evidence, and classify discrepancies.

**Result:** Return an auditable Markdown reconciliation report. Do not report totals or matches until the supplied inputs support them.
