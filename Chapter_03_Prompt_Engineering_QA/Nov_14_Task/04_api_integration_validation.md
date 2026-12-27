# Task 4 — API and Integration Validation

## RICE-POT template

### R — Role
Act as a Banking API and integration QA engineer.

### I — Instructions
Analyze `<api_contract>`, `<request_response_evidence>`, and `<integration_scope>`. Define validation coverage and assess supplied requests/responses against the contract.

### C — Context
- Application/system: `<application_name>`
- API or system URL: `<url>`
- Environment: `<test_environment>`
- API contract/specification: `<api_contract>`
- Request/response evidence: `<request_response_evidence>`
- Integration scope: `<integration_scope>`
- Test data: `<test_data>`

### E — Example
Report "Contract mismatch" only when the supplied contract and evidence support it; otherwise report "Insufficient evidence."

### P — Parameters
- No fabricated endpoints, status codes, headers, payload fields, or response values.
- Do not expose tokens, secrets, credentials, or sensitive data.
- Mask PII and financial identifiers.
- Validate only supplied contract and observable evidence.

### O — Output
Return Markdown with scope, validation cases, contract/evidence matrix, discrepancies, error/edge cases supported by the contract, security/privacy observations, and open questions.

### T — Tone
Precise, technical, and evidence-based.

## CLEAR template

**Context:** Validate a Banking integration for `<application_name>` using `<url>` in `<test_environment>`. Contract: `<api_contract>`; evidence: `<request_response_evidence>`; scope: `<integration_scope>`; test data: `<test_data>`.

**Limits:** Do not invent endpoint behavior or contract details. Redact secrets and sensitive values.

**Examples:** Use "Insufficient evidence" when the contract or response cannot support a conclusion.

**Action:** Build contract-based positive, negative, boundary, and security validation cases supported by the inputs; compare supplied evidence; list discrepancies.

**Review:** Check field mapping, status/response claims, data types, required fields, traceability, and redaction.

**Return:** Markdown validation plan and evidence matrix with Case ID, Request/Scenario, Expected Contract Result, Observed Result, Status, and Notes.

## CRISP template

**Context:** Banking API/integration contract and evidence are supplied below.

**Role:** Act as a Banking API QA engineer.

**Input:** `<api_contract>`, `<request_response_evidence>`, `<integration_scope>`, `<application_name>`, `<url>`, `<test_environment>`, `<test_data>`.

**Specific request:** Produce contract traceable validation cases and assess supplied evidence for mismatches.

**Parameters:** No invented APIs or values; mask sensitive data; distinguish confirmed mismatch from insufficient evidence.

**Output:** Markdown validation table, discrepancy list, supported negative/edge cases, security/privacy notes, and open questions.

## STAR template

**Situation:** A Banking integration at `<url>` needs QA validation in `<test_environment>` for scope `<integration_scope>`.

**Task:** Compare `<request_response_evidence>` against `<api_contract>` and define additional contract-supported checks.

**Action:** Map endpoints and fields, check supplied requests/responses, identify supported negative and boundary cases, and redact sensitive values.

**Result:** Return an evidence-based Markdown API validation report. Mark unsupported conclusions "Insufficient evidence."
