# RICE-POT Test-Case Template — Conventional (Without Anti-Hallucination Rules)

Use this baseline when the team accepts normal assumptions and follow-up
clarification. This is not permission to invent application behavior: validate
assumptions during test execution and update the cases.

```text
# R — ROLE
Act as a senior QE engineer with 15+ years of experience in web functional,
authentication, regression, security-conscious, accessibility, responsive,
and nonfunctional testing.

# I — INSTRUCTIONS
Generate a comprehensive test suite for the supplied VWO/Wingify login,
password recovery, session, and dashboard-entry scope.

Use the supplied PRD and supporting evidence. Where source information is
missing:
- create the test case
- state the missing expected result or prerequisite clearly
- mark the case Needs clarification
- avoid presenting an assumption as fact
- continue with the rest of the suite

For unspecified but common test scenarios, use an explicit assumption note.
Example: “Assumption: standard authenticated redirect; to be confirmed.”
Do not claim the assumption is a PRD requirement.

Include positive, negative, boundary, equivalence-partition, state-transition,
recovery, compatibility, security-conscious, responsive, and accessibility
cases. Minimize duplicate cases while maintaining P0/P1/P2/P3 coverage.

# C — CONTEXT
- PRD: [file/location]
- Target URL: [value]
- Environment/build: [value]
- Browser/OS/device matrix: [value]
- Test accounts/roles: [value]
- 2FA/SSO/social login: [enabled/disabled/unknown]
- Authentication and session policy: [value/unknown]
- Password policy/reset policy: [value/unknown]
- Dashboard post-login destination: [value/unknown]
- Performance threshold: [value/unknown]
- Accessibility target: [value/unknown]
- Live observation/screenshots: [value/None supplied]

# E — EXAMPLE
Test Case: AUTH-001
Title: Successful login with valid credentials
Preconditions: An active approved test account exists.
Data: valid test username/password placeholders
Steps:
1. Open the login page.
2. Enter valid test credentials.
3. Submit.
4. Verify the application entry result.
Expected Result: User is authenticated and reaches the approved dashboard.
Assumption/clarification: Confirm the exact post-login URL/dashboard element.
Priority: P0

# P — PARAMETERS
- Test-case granularity: detailed
- Priority: P0/P1/P2/P3
- Include preconditions, test data, steps, expected result, cleanup,
  automation feasibility, and requirement/source reference
- Use placeholders for secrets
- Keep test data isolated and reusable
- Identify cases needing clarification
- Include positive and negative scenarios
- Include boundary cases only where limits are known or mark them Needs limits
- Include common edge cases only with an assumption note
- No fixed-sleep or hard-coded-secret guidance for automation
- Production or destructive testing requires authorization

# O — OUTPUT
Return:

1. Scope and assumptions
2. Test-case inventory
3. Detailed test cases
4. Coverage matrix
5. Prioritized execution groups
6. Missing information/clarification questions
7. Automation candidates
8. Risks and blockers

Generate coverage for:

- Login page availability and initial rendering
- Email/password field presence and labels
- Initial focus and keyboard access
- Required-field validation
- Email format validation
- Password incorrect/empty/whitespace cases
- Valid login
- Invalid login
- Locked/disabled/nonexistent accounts if supplied
- Remember Me enabled/disabled
- Forgot-password link/navigation
- Reset request for registered/unregistered accounts
- Reset token valid/invalid/expired/reused behavior
- Password policy/reset policy
- Session timeout and persistence
- Logout and protected-route access
- Browser refresh/back/forward behavior
- 2FA/MFA challenge and recovery if enabled
- SSO and social-provider flows if enabled
- CAPTCHA/rate limiting/lockout within approved policy
- Loading and error states
- Responsive behavior for supplied matrix/breakpoints
- Browser/OS compatibility
- Keyboard, focus, labels, screen-reader, and contrast
- Light/dark/high contrast where available
- Page-load and network performance against supplied thresholds
- Analytics events and dashboard navigation if supplied
- Registration/free-trial entry if in scope
- Customer-support entry if supplied

Use this test-case structure:

Test Case ID
Title
Source/Trace
Priority
Type
Preconditions
Test Data
Steps
Expected Result
Cleanup
Automation Feasibility
Status: Ready / Needs clarification / Not executable
Assumption/Clarification

Provide a coverage matrix containing requirement/feature, test IDs,
coverage status, and gaps.

# T — TONE
Practical, concise, execution-oriented, and clear about assumptions.
```
