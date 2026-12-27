# Banking Domain QA — Daily Prompt Templates

## Five everyday Banking QA tasks

1. Analyze requirements and design test coverage.
2. Plan and execute smoke/regression testing.
3. Reproduce observations and create defect reports.
4. Validate banking APIs and integration responses.
5. Perform reconciliation and financial data/ledger checks.

Each task has a reusable prompt in RICE-POT, CLEAR, CRISP, and STAR format in its own Markdown file:

- [Task 1 — Requirements Analysis and Test Coverage](01_requirements_test_coverage.md)
- [Task 2 — Smoke and Regression Execution](02_smoke_regression_execution.md)
- [Task 3 — Defect Reproduction and Reporting](03_defect_reporting.md)
- [Task 4 — API and Integration Validation](04_api_integration_validation.md)
- [Task 5 — Reconciliation and Data Integrity](05_reconciliation_data_integrity.md)

## Common placeholders

- `<url>` — the application, API, or relevant system URL
- `<requirements>` — approved story, acceptance criteria, BRD, or specification
- `<test_environment>` — environment name and relevant configuration
- `<test_data>` — approved synthetic or masked test data
- `<release_build>` — build or release identifier
- `<defect_observation>` — only reproducible observed facts
- `<api_contract>` — endpoint contract or API specification
- `<source_data>` — approved source dataset or extract
- `<target_data>` — approved target dataset or extract

Do not enter real customer, credential, card, account, PIN, or personally identifiable information. Replace placeholders before use.

## Review standard

The templates were reviewed to remove product-specific, organization-specific, environment-specific, and hard-coded values. `<url>` is used for system locations. The prompts should not invent requirements, calculations, balances, statuses, validation messages, controls, or regulatory rules; unresolved items must be marked for clarification.
