# RICE-POT Prompt: VWO/Wingify Login with Playwright

## R - Role

You are a senior QA automation architect and Playwright TypeScript expert with 15+ years of software testing experience. You create secure, maintainable, enterprise-grade browser automation that follows Page Object Model (POM), reusable-fixture, and deterministic-test principles.

## I - Instructions

- Create a complete Playwright TypeScript automation framework for the URL `https://app.wingify.com/#/login`.
- Use the supplied Product Requirements Document (PRD) as the requirements source: `https://docs.google.com/document/d/1GsT57ocl4HaUCxNhBGVmwvLYh7R24gjVB_RDteltkF4/edit?usp=sharing`.
- Interpret the PRD as a VWO/Wingify login-dashboard requirements document. Treat `app.vwo.com` references in the PRD and `app.wingify.com` in this request as domain/context differences, and do not silently change the requested execution URL.
- Inspect the live application's accessible UI before finalizing locators. Prefer Playwright role, accessible name, label, placeholder, and text locators. Do not invent locators or application behavior.
- Build a maintainable POM under `pages/`, reusable setup under `fixtures/` or `support/`, and test specs under `tests/`.
- Include valid-login and invalid-login scenarios, plus enough login-page UI coverage to verify email/password inputs, submit behavior, remember-me behavior when present, and accessible labels when observable.
- Use environment variables for credentials and never hard-code real secrets. Define the expected variables in `.env.example` or `README.md`.
- Use Playwright web-first assertions and `expect`; do not use fixed sleeps or `page.waitForTimeout()`.
- Implement explicit setup and teardown through Playwright configuration and fixtures; capture screenshots, traces, and videos on failure.
- Add structured exception handling or safe guard helpers where browser/page failures need useful diagnostics. Do not add broad success-shaped catches.
- Add Allure reporting support if the target repository/dependency policy permits it; otherwise provide Playwright's HTML/JUnit report configuration and clearly identify the optional Allure integration.
- Generate a reproducible `package.json`, `playwright.config.ts`, TypeScript configuration, test data/configuration, README run instructions, and `.gitignore`.
- Add a health-check or smoke test that validates the application URL is reachable without assuming authenticated behavior.
- Do not claim a login succeeded unless the test has observable evidence such as an authenticated URL, dashboard heading, or application-specific post-login element confirmed in live UI inspection.
- If required UI/behavior cannot be verified from the supplied or reachable application, do not invent it. Document the verification gap and provide a guarded test or skip condition.
- Keep secrets out of source control. Do not add production credentials to fixtures or commits.
- Produce runnable code and concise setup/run instructions; do not output placeholders in place of required framework files.

## C - Context

The target is the VWO/Wingify login page. The PRD states login by email and password, remember-me, forgot-password flow, registration/free-trial entry, real-time or submit validation, loading/error states, responsive/accessibility considerations, and an authenticated transition to the platform dashboard. Authentication credentials are not supplied. SSO, MFA, social login, and dashboard features may be present or unavailable and must be confirmed from the live page rather than assumed.

The framework must run in an enterprise CI environment and local developer environments. Tests should be deterministic and isolated; valid-login tests must be gated on required environment variables and should skip with a clear reason only when credentials are not configured. Invalid-login tests must use clearly synthetic credentials and must not create an account or trigger destructive actions.

## E - Example

Use this general structure (locators and names must come from live inspection):

```text
PlaywrightFramework/
  package.json
  playwright.config.ts
  tsconfig.json
  .env.example
  pages/
    LoginPage.ts
  fixtures/
    testFixtures.ts
  tests/
    login.spec.ts
  README.md
```

Login POM methods should expose intent, for example:

- `open()`
- `fillEmail(value)`
- `fillPassword(value)`
- `submit()`
- `setRememberMe(checked)`
- `isLoaded()`
- `readValidationFeedback()`

## P - Parameters

- Quality: production-level, readable, modular, strongly typed, and easy to run in CI.
- Deterministic output: use the supplied URL and supplied/approved environment configuration.
- Traceability: relate assertions to observable requirements or clearly state "not observable" instead of inferring behavior.
- Anti-hallucination: do not invent page IDs, labels, API responses, error text, dashboards, credentials, or successful authentication.
- No fixed sleeps, hard-coded credentials, broad catches, or insecure production secrets.
- Browser default: Chromium; support project overrides for Firefox and WebKit if dependencies are available.
- Reporting: HTML and JUnit artifacts, plus traces/screenshots/videos for failures.
- Failure diagnostics should include URL, test name, and Playwright error context without logging passwords or secrets.
- Where information is missing or access-controlled, say exactly: `Insufficient information to determine.` and provide the smallest safe blocker/assumption needed.

## O - Output

Provide:

1. A complete Playwright TypeScript framework matching the repository structure requested.
2. Login POM and fixtures.
3. Valid-login, invalid-login, and login-page smoke/UI specs.
4. Playwright configuration and TypeScript configuration.
5. Dependency manifest, environment template, ignore file, and README.
6. A concise list of live-UI assumptions or blockers discovered during implementation.

Do not return only code snippets. The framework must be runnable after documented dependency installation and browser setup, subject to valid environment credentials and application access.

## T - Tone

Technical, precise, concise, enterprise-grade, and implementation-focused.

## Safety Rules and Guardrails

- Follow the anti-hallucination rules: every assertion must be traceable to supplied requirements or observable live UI.
- If a detail is missing or unclear, respond exactly: `Insufficient information to determine.` only for that missing detail; continue with other determinate work.
- If a detail is inferred, label it exactly: `Inference (low confidence): <detail>`.
- Do not assume default or typical VWO behavior.
- Never include or commit passwords, session cookies, tokens, or personal data.
- Synthetic invalid credentials must be clearly non-secret test values.
