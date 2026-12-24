# VWO/Wingify Login Test Cases

## Source and execution basis

- Target URL: `https://app.vwo.com/#/login`
- Browser supplied: Chrome
- Supplied account identifier: `admin@wingify.com`
- Password: supplied in chat; do not add it to this file or source control.
  Store it in an approved secret manager/test configuration.
- Live UI evidence observed on 2026-12-24:
  page title `Login - Wingify`, Email address, Password, Forgot Password?,
  Remember me, Sign in, Sign in with Google, Sign in using SSO,
  Sign in with Passkey, Start a free trial, Privacy policy, and Terms.
- PRD source: supplied VWO Login Dashboard PRD.

## Status definitions

- **Ready**: sufficient supplied or observed evidence exists for execution.
- **Blocked - missing expected result**: cannot be completed deterministically
  until exact behavior or evidence is supplied.
- **Needs live execution**: UI control can be executed, but account/provider
  outcome or authorized test data is not confirmed.

## Test cases

| ID | Priority | Area | Preconditions/data | Steps | Expected result | Status / gap |
|---|---|---|---|---|---|---|
| LOGIN-001 | P0 | Page availability | Chrome; target URL | Open the URL; wait for page load | `Login - Wingify` page loads and application main content is visible. | Ready for smoke execution; initial console 401/JS error requires triage and not be attributed to account |
| LOGIN-002 | P0 | Initial UI | Login page open | Verify Email address and Password fields and Sign in | Observed labels/placeholders and Sign in control are present. | Ready for live UI verification |
| LOGIN-003 | P1 | Initial focus | Login page open in Chrome | Observe focus after load | PRD says first input should receive auto-focus, exact live behavior not yet supplied. | Blocked - missing live behavior/expected result |
| LOGIN-004 | P0 | Valid login | Active approved account `admin@wingify.com`; password from secure store | Enter account identifier and password; select Sign in | Account is authenticated and an approved post-login state is shown. | Needs live execution; exact dashboard URL/title/widget must be supplied |
| LOGIN-005 | P0 | Invalid password | Valid account identifier; non-production synthetic wrong password | Enter identifier and wrong password; submit | Authentication is rejected and user receives an application-approved failure result. Exact message/field behavior not supplied. | Blocked - missing exact error behavior |
| LOGIN-006 | P1 | Unregistered account | Synthetic unregistered email; known password | Enter and submit | Insufficient information to determine whether the application reveals “unknown account,” “invalid credentials,” or a generic response. | Blocked - missing exact behavior/account enumeration policy |
| LOGIN-007 | P1 | Empty fields | Login page open | Leave both fields empty; submit | Required-field behavior must match supplied product specification. | Blocked - missing exact validation behavior |
| LOGIN-008 | P1 | Empty email | Password entered; email empty | Submit | Expected required-field behavior/message not supplied. | Blocked - missing exact behavior |
| LOGIN-009 | P1 | Empty password | Email entered; password empty | Submit | Expected required-field behavior/message not supplied. | Blocked - missing exact behavior |
| LOGIN-010 | P1 | Malformed email | Values such as `plaintext`, `@domain`, `x@@domain.com` | Enter each value with password; submit | PRD mentions email format validation, but exact accepted formats/messages are not supplied. | Blocked - missing email policy/messages |
| LOGIN-011 | P2 | Whitespace | Approved account identifier and password with leading/trailing whitespace | Enter values and submit | Insufficient information to determine whether whitespace is trimmed or rejected. | Blocked - missing behavior |
| LOGIN-012 | P2 | Password visibility | Password entered | Select Toggle password visibility | Password text visibility changes according to live control behavior. Exact retained state/label behavior not supplied. | Needs live execution |
| LOGIN-013 | P1 | Password visibility keyboard | Login page open | Navigate to Toggle password visibility and activate via keyboard | Control is reachable and operable; exact accessibility name/status announcement not supplied. | Needs live accessibility observation |
| LOGIN-014 | P1 | Remember me checked | Approved account; supplied password | Enable Remember me and complete successful login | Persistent-session behavior and duration are not supplied. | Blocked - missing Remember Me policy |
| LOGIN-015 | P1 | Remember me unchecked | Approved account; supplied password | Leave Remember me unchecked and complete successful login | Session behavior/duration is not supplied. | Blocked - missing session policy |
| LOGIN-016 | P1 | Remember me expiry | Completed login with Remember me enabled | Wait beyond the approved persistence interval or close/reopen as product policy defines | Insufficient information to determine. | Blocked - missing duration/test method |
| LOGIN-017 | P1 | Forgot Password entry | Login page open | Select Forgot Password? | Reset flow destination/content is not supplied. | Needs live execution; exact reset behavior remains blocked |
| LOGIN-018 | P2 | Forgot Password registered email | Approved reset-capable account and mailbox | Start reset for the account | Email delivery, exact page, token lifetime, and success text are not supplied. | Blocked - missing reset policy |
| LOGIN-019 | P2 | Forgot Password unknown email | Synthetic unregistered email and approved reset mailbox | Submit reset request | Account-enumeration behavior and exact response are not supplied. | Blocked - missing policy |
| LOGIN-020 | P2 | Reset invalid/expired token | Invalid or expired reset token, if obtainable safely | Open token/reset URL and submit | Insufficient information to determine. | Blocked - missing reset implementation |
| LOGIN-021 | P2 | Reset already-used token | A previously completed reset token, if reset policy permits | Reopen and submit | Insufficient information to determine. | Blocked - missing reset implementation |
| LOGIN-022 | P2 | Google sign-in entry | Google provider is observed; account/provider access approved | Select Sign in with Google | Exact provider and account-selection behavior is not confirmed. | Needs live execution/provider authorization |
| LOGIN-023 | P2 | Google sign-in cancel | Google flow opened | Cancel or close provider flow | Insufficient information to determine. | Blocked - missing provider behavior |
| LOGIN-024 | P2 | SSO sign-in entry | SSO tenant/provider enabled and approved | Select Sign in using SSO | SSO path/provider/tenant behavior is not supplied. | Needs live execution |
| LOGIN-025 | P2 | SSO invalid tenant/domain | Synthetic invalid SSO identifier/domain | Enter invalid value if SSO flow permits | Insufficient information to determine. | Blocked - missing SSO flow/data |
| LOGIN-026 | P2 | Passkey sign-in entry | Passkey feature/device support approved | Select Sign in with Passkey | Passkey prompt/device/browser behavior is not supplied. | Needs live execution |
| LOGIN-027 | P2 | Free trial entry | Login page open | Select Start a free trial | Observed link should open the supplied Wingify free-trial URL; account creation/registration is out of scope unless supplied. | Ready for link target verification |
| LOGIN-028 | P2 | Privacy and Terms | Login page open | Select Privacy policy and Terms independently | Observed targets open and remain usable. Exact policy text/content is not test-defined. | Ready for navigation/link verification |
| LOGIN-029 | P1 | Keyboard login | Chrome; active account | Navigate Email, Password, Remember me, Sign in using keyboard; submit | All controls are reachable and operable; exact focus order not supplied. | Needs live accessibility execution |
| LOGIN-030 | P1 | Keyboard labels | Login page open | Inspect accessible names and activate clickable labels | Email address and Password have usable labels/accessible names. | Needs live accessibility snapshot |
| LOGIN-031 | P1 | Password manager/autofill | Chrome profile/extension approved | Trigger autofill or paste approved test account | Behavior is not supplied. | Blocked - missing browser/security policy |
| LOGIN-032 | P1 | Session refresh | Successfully authenticated test account | Refresh browser in dashboard and login states | Expected session behavior is not supplied. | Blocked - missing session policy |
| LOGIN-033 | P1 | Logout | Successfully authenticated test account | Use application logout if observed | Logout control and post-logout state are not supplied. | Blocked - missing live dashboard evidence |
| LOGIN-034 | P1 | Direct protected route | Session logged out | Open approved protected route | Exact redirect/unauthorized behavior is not supplied. | Blocked - missing protected route |
| LOGIN-035 | P2 | Concurrent sessions | Successfully authenticated test account; second Chrome session/profile | Open concurrent sessions according to approved policy | Concurrent-session behavior is not supplied. | Blocked - missing policy |
| LOGIN-036 | P2 | Session timeout | Successfully authenticated test account | Leave session inactive beyond approved timeout | Timeout duration and warning behavior are not supplied. | Blocked - missing timeout |
| LOGIN-037 | P2 | Rate limiting/lockout | Written authorization and approved account thresholds | Perform only approved negative attempts | Threshold, lockout duration, CAPTCHA, and response behavior are not supplied. | Blocked - missing approved security policy |
| LOGIN-038 | P2 | Responsive Chrome | Chrome; device profiles approved | Verify login page at approved viewport widths | Breakpoints and pass criteria are not supplied. | Blocked - missing viewport matrix |
| LOGIN-039 | P2 | Zoom/reflow | Chrome 200% zoom | Navigate/operate login page | WCAG target and pass criteria need approval. | Blocked - missing acceptance criteria |
| LOGIN-040 | P1 | Page-load performance | Chrome; approved network and measurement tool | Navigate to URL; record approved metric | PRD states login page load within 2 seconds, but measurement method/conditions are not supplied. | Blocked - missing performance test method |
| LOGIN-041 | P2 | Browser console/network triage | Chrome target URL | Capture console and network events on load | Initial run showed 401 responses and a JavaScript error; determine whether reproducible, environment-related, or login-impacting. | Needs investigation; not yet a pass/fail defect |
| LOGIN-042 | P2 | Analytics login events | Authorized observability access | Complete an approved login and inspect supplied analytics taxonomy | Event names/properties are not supplied. | Blocked - missing analytics specification |

## Coverage added since the earlier gaps response

- Exact target URL and Chrome scope
- Supplied account identifier
- Live observed login controls and legal/trial links
- Valid-login execution is now account-specific, but still needs secure credential
  configuration and approved post-login evidence
- Google, SSO, Passkey, password visibility, and free-trial areas can now be
  included rather than assumed generically

## Remaining minimum stakeholder inputs

1. Environment/build/tenant and whether app.vwo.com is production/test.
2. Confirm account status and provide credentials via approved secret handoff.
3. Exact successful-login dashboard URL/title/widget.
4. Exact email/password validation rules and user-visible text.
5. Remember Me/session timeout, cookie/storage, and concurrent-session policy.
6. Forgot-password/reset flow, token policy, mailbox, and approved behavior.
7. Whether 2FA/MFA is enabled and test account/flow.
8. Enabled Google/SSO/Passkey tenants and exact success/cancel/error behavior.
9. Approved rate-limit/lockout/CAPTCHA policy and test authorization.
10. Browser/device/viewport matrix and performance measurement method.
11. Accessibility AT/browser matrix and WCAG acceptance procedure.
12. Analytics event taxonomy and dashboard expected elements.
