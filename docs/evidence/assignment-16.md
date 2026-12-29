# Assignment 16: test evidence

Tested on 29 Dec 2026 on an Android emulator (Pixel 9, Android 15) with Expo Go, SDK 58. The name, email and passwords are made up for the test. Nothing is sent at this stage.

## When is the form valid?

| Field | Sign up | Sign in |
|---|---|---|
| Full name | Not blank after trimming | Not shown |
| Email | Not blank, looks like `name@example.com` after trimming | Same |
| Password | At least 8 characters, never trimmed | Not blank |
| Confirm password | Exactly the same as the password | Not shown |

## On the phone

| # | Test | Expected | Observed |
|---|---|---|---|
| 1 | Create account with everything blank | Blocked, one error per field | 4 errors, no message |
| 2 | Email `not-an-email`, a 5-character password, a different confirmation | Blocked | "Enter a valid email...", "Use at least 8 characters.", "The passwords do not match." |
| 3 | Switch to Sign in | Passwords and errors clear, no name or confirmation field | As expected. The email stays, so it need not be typed again |
| 4 | Switch back to Sign up | Passwords stay empty | As expected |
| 5 | Correct sign-up form | Local message, not signed in | "The form is filled in correctly. Nothing was sent and you are not signed in yet." |
| 6 | Passwords on screen | Masked | Dots only. Android briefly shows the last typed character, which is a phone setting |
| 7 | Small screen (320 dp wide), text at 130%, keyboard open | Submit can be reached | Create account is fully visible above the keyboard after scrolling |
| 8 | Back arrow or Android Back, "Continue without an account" | Home opens | Both open Home |
| 9 | `npx tsc --noEmit`, `npx expo lint` | No errors | No errors |

## Validation rules

`validateAccount` was also run directly with 19 cases, and all passed. Examples: a name with only spaces, `a@b`, `a b@c.co`, `a@@b.co`, 7 characters, 7 characters plus a space (allowed, because a space can be part of a password), a confirmation that differs only by a trailing space or by upper case, and sign in with a short password (allowed, because the server decides).

**Fixed while testing:** with large text on a small screen, the new Account button split the name "CampusStore" over two lines. The button now moves below the name.

| Blank | Invalid | Sign in | Valid | Small screen with keyboard |
|---|---|---|---|---|
| ![Blank](a16-blank.png) | ![Invalid](a16-invalid.png) | ![Sign in](a16-signin-mode.png) | ![Valid](a16-valid.png) | ![Keyboard](a16-keyboard-small-screen.png) |
