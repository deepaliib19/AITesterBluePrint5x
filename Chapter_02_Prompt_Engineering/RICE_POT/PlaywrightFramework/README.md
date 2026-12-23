# Wingify/VWO Login Playwright Framework

This framework validates the login page at `https://app.wingify.com/#/login`.

## Setup

```powershell
npm install
npx playwright install chromium
```

Set credentials for valid-login coverage in your shell (do not commit secrets):

```powershell
$env:VWO_EMAIL = "authorized-test-user@example.com"
$env:VWO_PASSWORD = "authorized-test-password"
npm test
```

Optional alternative: copy `.env.example` to `.env`, but Playwright does not load `.env` unless dotenv is added. The repository scripts currently read variables from the process environment.

## Run

```powershell
npm test
npm run test:headed
npm run report
```

CI produces HTML/JUnit artifacts. Failure screenshots, traces, and videos are written under `test-results/`.

The valid-login test is skipped when `VWO_EMAIL` or `VWO_PASSWORD` is absent. The invalid-login test uses synthetic credentials and must not be used as a brute-force or account-enumeration test.
