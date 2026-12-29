# Practice Test Login - Standard Test Plan

## Application Overview

Comprehensive functional, negative, edge, session, keyboard, accessibility, compatibility, security, and regression test plan for the practice login application at https://practicetestautomation.com/practice-test-login/.

## Test Scenarios

### 1. Smoke and Positive Login Scenarios

**Seed:** `https://practicetestautomation.com/practice-test-login/`

#### 1.1. Successful login with valid username and password

**File:** `tests/practice-login/successful-login.spec.ts`

**Steps:**
  1. Start from a blank browser session and navigate to https://practicetestautomation.com/practice-test-login/.
    - expect: The login page loads successfully.
    - expect: Username and Password fields and the Submit button are visible.
  2. Enter `student` in Username and `Password123` in Password.
    - expect: Both values are accepted in the fields.
    - expect: The Password field masks the entered characters.
  3. Select the Submit button.
    - expect: The browser navigates to a URL containing `/logged-in-successfully/`.
    - expect: The page displays the logged-in success heading.
    - expect: The page shows `Congratulations student. You successfully logged in!` or the equivalent success message.
    - expect: The `Log out` link is visible.

#### 1.2. Verify logout after successful login

**File:** `tests/practice-login/logout.spec.ts`

**Steps:**
  1. Complete the valid login flow.
    - expect: The success page is displayed.
  2. Select `Log out`.
    - expect: The browser returns to the practice login page.
    - expect: A protected success state is no longer displayed.
    - expect: The user can no longer access the success state as an authenticated session.

#### 1.3. Navigate directly to the success URL after logout

**File:** `tests/practice-login/direct-success-url.spec.ts`

**Steps:**
  1. Log in successfully, log out, and then navigate directly to `https://practicetestautomation.com/logged-in-successfully/`.
    - expect: The application does not expose protected success content without a valid login state.
    - expect: The user is redirected or remains on the login page as appropriate to the application's session model.

### 2. Negative Login and Validation Scenarios

**Seed:** `https://practicetestautomation.com/practice-test-login/`

#### 2.1. Invalid username with valid password

**File:** `tests/practice-login/invalid-username.spec.ts`

**Steps:**
  1. Open a fresh login page.
    - expect: Username and Password fields are blank and no stale result is shown as a current user action.
  2. Enter `incorrectUser` in Username and `Password123` in Password.
    - expect: Both values appear in their fields.
  3. Select Submit.
    - expect: The URL remains on `/practice-test-login/`.
    - expect: The `#error` message is `Your username is invalid!`.
    - expect: No success page or Log out link is shown.

#### 2.2. Valid username with invalid password

**File:** `tests/practice-login/invalid-password.spec.ts`

**Steps:**
  1. Open a fresh login page.
    - expect: The login page is ready for input.
  2. Enter `student` in Username and `incorrectPassword` in Password.
    - expect: The Password field remains masked.
  3. Select Submit.
    - expect: The URL remains on `/practice-test-login/`.
    - expect: The `#error` message is `Your password is invalid!`.
    - expect: No success page or Log out link is shown.

#### 2.3. Both credentials invalid

**File:** `tests/practice-login/both-invalid.spec.ts`

**Steps:**
  1. Enter `incorrectUser` and `incorrectPassword`.
    - expect: No success state is reached.
  2. Select Submit.
    - expect: The page remains on the login page.
    - expect: An appropriate invalid-username or invalid-password error is displayed once, without exposing credential details.

#### 2.4. Both fields blank

**File:** `tests/practice-login/both-fields-empty.spec.ts`

**Steps:**
  1. Leave Username and Password blank and select Submit.
    - expect: No navigation to the success page occurs.
    - expect: An appropriate validation/error message is displayed.
    - expect: The page does not indicate successful authentication.

#### 2.5. Username blank and password valid

**File:** `tests/practice-login/username-empty.spec.ts`

**Steps:**
  1. Leave Username blank, enter `Password123`, and select Submit.
    - expect: The login is rejected.
    - expect: An appropriate username validation or invalid-username message is displayed.

#### 2.6. Username valid and password blank

**File:** `tests/practice-login/password-empty.spec.ts`

**Steps:**
  1. Enter `student`, leave Password blank, and select Submit.
    - expect: The login is rejected.
    - expect: An appropriate password validation or invalid-password message is displayed.

#### 2.7. Repeated failed submissions

**File:** `tests/practice-login/repeated-failure.spec.ts`

**Steps:**
  1. Submit three or more invalid credential combinations in succession.
    - expect: Each attempt remains on the login page unless throttled or locked.
    - expect: The error message updates consistently and is not duplicated.
    - expect: No success session or logout control is introduced.

### 3. Credential Edge and Input-Handling Scenarios

**Seed:** `https://practicetestautomation.com/practice-test-login/`

#### 3.1. Leading and trailing whitespace in username

**File:** `tests/practice-login/username-whitespace.spec.ts`

**Steps:**
  1. Enter `  student  ` and `Password123`, then submit.
    - expect: The application rejects the login or documents and consistently applies trimming behavior.
    - expect: It does not accidentally authenticate an unnormalized input.

#### 3.2. Whitespace-only credentials

**File:** `tests/practice-login/whitespace-only.spec.ts`

**Steps:**
  1. Enter spaces only in both fields and submit.
    - expect: The login is rejected.
    - expect: A clear validation/error message is shown.
    - expect: No success state or sensitive content is exposed.

#### 3.3. Username case sensitivity

**File:** `tests/practice-login/username-case.spec.ts`

**Steps:**
  1. Enter `Student` with `Password123` and submit.
    - expect: The login follows the documented case-sensitivity rule.
    - expect: If username matching is case-sensitive, the login is rejected with the invalid-username message.

#### 3.4. Password case sensitivity

**File:** `tests/practice-login/password-case.spec.ts`

**Steps:**
  1. Enter `student` with `password123` and submit.
    - expect: The login is rejected with `Your password is invalid!`.
    - expect: No success state is reached.

#### 3.5. Special characters in username

**File:** `tests/practice-login/username-special-chars.spec.ts`

**Steps:**
  1. Submit a username containing HTML or script-like characters, for example `<script>alert(1)</script>`, with a valid password.
    - expect: No script or HTML is executed.
    - expect: The credential is rejected as invalid.
    - expect: No page markup is altered.

#### 3.6. Very long input values

**File:** `tests/practice-login/long-input.spec.ts`

**Steps:**
  1. Enter 1000 or more characters into each field and submit.
    - expect: The application handles the input without crashing or hanging.
    - expect: The credential is rejected.
    - expect: No server or browser error is introduced.
    - expect: No unexpected data is echoed unsanitized.

#### 3.7. Copy, paste, and autofill behavior

**File:** `tests/practice-login/copy-paste-autofill.spec.ts`

**Steps:**
  1. Paste the valid credentials into the fields; also verify browser autofill, where supported.
    - expect: The credential values are accepted exactly as entered.
    - expect: Paste/autofill does not trigger unintended submission.
    - expect: Valid credentials authenticate normally.

#### 3.8. Password field masking

**File:** `tests/practice-login/password-masking.spec.ts`

**Steps:**
  1. Enter a password and inspect both the field rendering and copied/selected value if supported.
    - expect: Characters are visually masked with the password input type.
    - expect: The Password field does not expose plaintext in labels or the visible UI.

#### 3.9. Submit button with duplicate rapid clicks

**File:** `tests/practice-login/duplicate-submit.spec.ts`

**Steps:**
  1. Click Submit repeatedly and rapidly with valid credentials.
    - expect: Only one authentication/navigation result occurs.
    - expect: No duplicate session or navigation errors occur.
    - expect: The UI remains stable.

### 4. Keyboard and Accessibility Scenarios

**Seed:** `https://practicetestautomation.com/practice-test-login/`

#### 4.1. Keyboard-only navigation and submission

**File:** `tests/practice-login/keyboard-navigation.spec.ts`

**Steps:**
  1. Use Tab to move through Username, Password, and Submit; use Shift+Tab to move backward.
    - expect: The focus order follows the visual layout.
    - expect: Every control has a visible keyboard focus indicator.
    - expect: The Submit control is reachable and operable with Enter or Space.
  2. Enter valid credentials using only the keyboard and attempt submission.
    - expect: A keyboard activation of Submit produces the same success result as mouse activation.
    - expect: This behavior should be consistent if Enter is implemented as submission in the password field.

#### 4.2. Screen-reader and label validation

**File:** `tests/practice-login/accessibility-labels.spec.ts`

**Steps:**
  1. Inspect the page with accessibility tooling or a screen reader.
    - expect: Username and Password have associated accessible names.
    - expect: The Submit button has an accessible name.
    - expect: Error text is programmatically identifiable and announced when displayed.
    - expect: Heading and reading order are logical.
  2. Submit invalid credentials.
    - expect: The error message is perceivable and distinguishable from instructional text.
    - expect: Keyboard focus is not lost unexpectedly.

#### 4.3. Browser zoom and responsive layout

**File:** `tests/practice-login/responsive-layout.spec.ts`

**Steps:**
  1. Open the page at desktop, tablet, and mobile viewport sizes and at 200% browser zoom.
    - expect: No controls overlap or become inaccessible.
    - expect: The page remains horizontally usable without clipped login fields.
    - expect: Success, error, and logout states remain visible and reachable.

### 5. Browser, Session, and Compatibility Scenarios

**Seed:** `https://practicetestautomation.com/practice-test-login/`

#### 5.1. Cross-browser login validation

**File:** `tests/practice-login/cross-browser.spec.ts`

**Steps:**
  1. Run positive and negative login flows in supported Chromium, Firefox, and WebKit browsers.
    - expect: Valid credentials lead to the success page in every supported browser.
    - expect: Invalid credentials show the correct error text.
    - expect: Layout and focus behavior remain consistent.

#### 5.2. Browser refresh after login

**File:** `tests/practice-login/refresh-success.spec.ts`

**Steps:**
  1. Log in successfully, then refresh the success page.
    - expect: The success page behavior follows the application's session model consistently.
    - expect: Any displayed authenticated state remains stable or an intentional re-authentication requirement is enforced.

#### 5.3. Browser back and forward navigation

**File:** `tests/practice-login/back-forward.spec.ts`

**Steps:**
  1. Log in successfully, select Log out, then use browser Back and Forward.
    - expect: No stale success state is accepted as a current authenticated session.
    - expect: The login page remains usable and no bypass occurs.

#### 5.4. Browser cache and session isolation

**File:** `tests/practice-login/cache-session-isolation.spec.ts`

**Steps:**
  1. Log in successfully in one browser profile or private window, then open the login page in a separate fresh profile.
    - expect: Authentication state is not incorrectly shared across isolated sessions.
    - expect: A fresh session cannot access protected content merely from cache or another profile's state.

#### 5.5. Network failure during submission

**File:** `tests/practice-login/network-failure.spec.ts`

**Steps:**
  1. Throttle or block network access immediately before submitting credentials.
    - expect: The page does not show a false success state.
    - expect: A recoverable error or loading state is displayed, if the application supports it.
    - expect: Retry after connectivity restoration does not corrupt state.
