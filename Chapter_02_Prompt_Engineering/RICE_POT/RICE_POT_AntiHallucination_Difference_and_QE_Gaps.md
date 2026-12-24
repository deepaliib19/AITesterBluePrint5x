# RICE-POT Difference and QE Missing-Information Response

## Difference found

| Area | With anti-hallucination | Conventional, without anti-hallucination |
|---|---|---|
| Unknown expected behavior | Marked blocked or “Insufficient information to determine.” | May have a Needs clarification mark and a conventional assumption |
| Traceability | Mandatory source citation for facts and assertions | Preferred/expected, but assumptions may be less strictly controlled |
| Guessing | Forbidden; inferred items are labeled low confidence | More tolerant of reasonable assumptions, but should still mark them |
| Unknown UI/API/error text | Not invented; case is blocked | May use a generic description such as “appropriate error shown” |
| Output determinism | Higher; same evidence should produce similar output | Lower; model wording and assumptions may vary |
| QA usefulness | Strong for audits, regulated work, and formal reviews | Faster for exploratory drafting and early planning |
| Follow-up effort | More explicit gaps and blockers | Fewer blockers initially, but assumptions may require later correction |
| Primary risk | Over-blocking when a reasonable inference could help | Silent or unnoticed unsupported requirements |

For this VWO/Wingify exercise, the anti-hallucination version is the safer
default because the PRD contains broad statements but not executable thresholds,
exact UI labels, exact messages, or environment-specific behavior.

## Information supplied in the latest request

The following resolves previously missing items:

- Target URL: `https://app.vwo.com/#/login`
- Browser: Chrome
- Supplied account identifier: `admin@wingify.com`
- Password was supplied in chat; it is intentionally not repeated or stored in
  this repository artifact. Test credentials should be supplied through an
  approved secret store or secure handoff.
- Live page title observed: `Login - Wingify`
- Live Chrome observation on 2026-12-24 identified:
  - Email address textbox placeholder `Enter email ID`
  - Password textbox placeholder `Enter password`
  - Password visibility toggle
  - Forgot Password?
  - Remember me
  - Sign in
  - Sign in with Google
  - Sign in using SSO
  - Sign in with Passkey
  - Start a free trial
  - Privacy policy and Terms links

These live observations improve testability but are not a substitute for an
approved product oracle. Exact validation rules, exact error text, post-login
destination, session duration, reset behavior, SSO/provider configuration,
and account eligibility remain unconfirmed.

Live console/network observations included 401 responses and a JavaScript
error on initial page load. This evidence is insufficient to attribute those
events to the login account or login submission; investigate separately before
writing them as application defects.

## Better results obtained with the supplied information

Compared with the earlier prompt, the suite can now:

- target one exact URL rather than discuss domain ambiguity;
- scope the primary browser to Chrome;
- add a supplied test-account identifier;
- reference observed, not merely assumed, login controls;
- include Google, SSO, Passkey, password visibility, trial, and legal entry points
  that are confirmed live;
- distinguish Ready, Blocked — missing information, and Needs live execution;
- avoid storing the supplied password in source-controlled or repository text.

The main remaining execution blockers are exact post-login dashboard evidence,
password reset behavior, validation rules/messages, session policy, and account
authorization/status.

## Missing-information response — professional QE assessment

The supplied PRD supports broad test areas, not a complete executable test
oracle. A QE professional should not answer unknown application values from
memory or “typical login” behavior. The table below records what can be assessed
now and what must be supplied.

| Missing information | Professional answer from currently supplied sources | Required next input |
|---|---|---|
| Target URL/environment | Resolved for the supplied target: app.vwo.com login route. Whether it is production or another tenant/environment remains unconfirmed. | Environment, tenant, region, build |
| User roles/accounts | Target users are described broadly, but no role matrix or account types are supplied. | Approved account inventory and role/plan matrix |
| Exact UI | Partially resolved by live Chrome snapshot. | Approved screenshots/accessibility snapshot and final state behavior |
| Valid/invalid credentials | Account identifier and password were supplied in chat. Password must be kept in secure test configuration. | Confirm account status and secure credential source |
| Post-login dashboard | Dashboard transition is stated, but exact evidence is not. | Approved URL/title/heading/widget or API/event evidence |
| Email/password validation | Real-time/submit validation is mentioned, but exact rules/messages are not. | Validation policy and exact text where required |
| Password policy | Password complexity is mentioned, but no length/character/strength policy is supplied. | Product-approved password policy |
| Remember Me/session | Feature and secure/configurable sessions are mentioned, but timeout and persistence are not. | Timeout, cookie/storage, Remember Me duration, and revoke policy |
| Forgot password/reset | Flow is mentioned, but token lifetime and exact behavior are not. | Reset flow, token policy, mailbox, resend/reuse rules |
| 2FA/MFA | Optional enhancement is mentioned, not confirmed enabled. | Enabled/disabled status and approved test account/flow |
| SSO | Enterprise SSO is mentioned, not configured as confirmed scope. | Protocol/provider/tenant and test path |
| Social login | Optional providers are mentioned, not confirmed enabled. | Enabled provider list and test policy |
| Rate limiting/lockout | Protection is mentioned, but thresholds and response behavior are not. | Approved thresholds, lockout duration, CAPTCHA policy |
| Browser/OS/device | No matrix supplied. | Supported matrix and breakpoints |
| Page-load target | PRD states under 2 seconds, but measurement method and test condition are not. | Timing tool, percentile/average, network/device condition |
| Accessibility | WCAG 2.1 AA is named, but assistive technology and test procedure are not complete. | Browser/AT matrix and accessibility acceptance criteria |
| Analytics | Login tracking is mentioned, but event names/properties are not. | Event taxonomy and observability access |
| Security test authorization | No boundary or allowed security test scope supplied. | Written authorization and approved test types |
| Themes/high contrast | PRD is ambiguous about light/dark and high contrast. | Available features and acceptance criteria |
| Production safety | No test-window or account restrictions supplied. | Approved test window, environment, cleanup and data rules |

## QE professional position

- PRD facts: login dashboard, email/password login, remember me, forgot-password,
  dashboard transition, optional enterprise/authentication features, responsive,
  accessibility, and stated nonfunctional goals.
- Cannot determine: exact executable expected results, limits, UI text,
  redirects, account/role behavior, or enabled features.
- Recommended next step: product owner, engineering/security, UX, and accessibility
  stakeholders answer the table above; QA should then generate and review cases.
- Do not mark a test Ready until exact expected behavior and evidence are supplied
  or live-observed and approved.

## Short stakeholder questionnaire

1. Exact target URL/domain/environment and whether VWO/Wingify are aliases or separate.
2. Build/version and test window.
3. Browser, OS, device, breakpoint, and assistive-technology matrix.
4. Test account/role/plan matrix and secure credential-delivery method.
5. Exact email/password validation rules and messages.
6. Password policy and reset-token lifecycle.
7. Remember Me duration and normal session timeout.
8. Logout/concurrent-session/protected-route policy.
9. Exact post-login dashboard URL or observable indicator.
10. Enabled 2FA/MFA, SSO, social login, CAPTCHA, themes, and high contrast.
11. Exact rate-limit/lockout policy and authorized testing method.
12. Page-load measurement and accessibility acceptance procedure.
13. Analytics event names and customer-support behavior.
14. Screenshots or authorized live application access for exact UI evidence.

## Better result obtained
The supplied URL, Chrome scope, account identifier, and live page observation allowed more specific test cases:

42 test cases covering login, validation, Remember me, password recovery, Google, SSO, Passkey, accessibility, session, responsive, performance, analytics, and security areas.
Live Chrome UI is recorded: Email address, Password, Forgot Password?, Remember me, Sign in, Google, SSO, Passkey, free trial, privacy policy, and Terms.
Test cases can now distinguish:
Ready
Needs live execution
Blocked — missing expected result
