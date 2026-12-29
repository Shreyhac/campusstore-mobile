# Assignment 17: test evidence

Tested on 29 Dec 2026 on an Android emulator (Pixel 9, Android 15) with Expo Go, SDK 58. Names and emails are made up. Passwords were random and are not written down here.

Tests 1 to 3 and 10 use the real `campusstore` project, with Confirm email turned off. Tests 4 to 9 need answers that are hard to cause on purpose, so a copy of the app was connected to a small stand-in server on the computer. It logged each request without its password.

| # | Test | Expected | Observed |
|---|---|---|---|
| 1 | New account on the real project | User is saved in Supabase Auth, profile opens | Profile opened. `auth.users` has 1 user with the full name in its metadata and a hashed password |
| 1b | Close the app, then sign in with the same account | Profile opens | As expected |
| 1c | Open a category while signed in | Products load | 3 stationery products |
| 2 | Wrong password | Error, no navigation | "Wrong email or password." |
| 3 | Airplane mode, then Sign in | Error, no navigation | "Could not connect. Check your internet and try again." |
| 4 | Four fast taps on Create account, answer after 4 seconds | One request | The server received 1 request. The button showed "Creating account…" |
| 5 | Answer with a user but no session | Not signed in | "Check your email to confirm your account, then sign in. You are not signed in yet." Passwords cleared |
| 6 | Answer with a session, then Back | Profile opens, Back does not return to the form | Profile, then Home |
| 7 | Server fault with technical text in the answer | Text is not shown | "Something went wrong. Please try again." |
| 8 | Server never answers | Gives up after 10 seconds | "Could not connect..." and the button works again |
| 9 | Android Back while waiting | Stays on Home when the answer comes | As expected |
| 10 | Email that already has an account | Clear advice | "This email already has an account. Sign in instead." |
| 11 | Open `/profile` with a link, not signed in | No access | The account form opens |
| 12 | `.env` values missing | No crash | "Accounts are not set up in this app. You can still browse." |
| 13 | Search the code for logging, look at the server output | No password or token | None |
| 14 | `npx tsc --noEmit`, `npx expo lint` | No errors | No errors |

| Signed in | Sending | No session | Wrong password | Offline |
|---|---|---|---|---|
| ![Signed in](a17-signed-in.png) | ![Sending](a17-sending.png) | ![No session](a17-no-session.png) | ![Wrong password](a17-wrong-password.png) | ![Offline](a17-offline.png) |
