# Assignment 18: test evidence

Tested on 29 Dec 2026 on an Android emulator (Pixel 9, Android 15) with Expo Go, SDK 58. All people and emails are made up.

Tests 1 to 5 use the real `campusstore` project. Tests 6 to 12 need answers that are hard to cause on purpose, so a copy of the app was connected to a small stand-in server on the computer.

| # | Test | Expected | Observed |
|---|---|---|---|
| 1 | Guest taps Account | Account form, no private details | The form opened. Screenshots taken right after the tap show only Home and the form |
| 2 | Sign in with the test account | Its own name and email | Asha Test, campusstore.student1@example.com, initials AT, 29 December 2026 |
| 3 | Back, then Account again | Profile opens directly | As expected |
| 4 | Airplane mode, then Account | Error with Retry, no old details | "Could not connect", Retry, Go to Home |
| 5 | Internet back, then Retry | Profile loads | As expected |
| 6 | User without name, email or date | Safe text, no crash | "CampusStore student", "No email saved", "Not available", initials ? |
| 7 | Server rejects the session (403) | No details, Sign In | "Please sign in again". Sign In opens the form |
| 8 | Old session that cannot be renewed (400) | Same | "Please sign in again" |
| 9 | Server fault with technical text (500) | Text is not shown, Retry | "Could not load your profile" |
| 10 | Old session, and the server never answers | Stops waiting | "Could not connect" after 12 seconds |
| 11 | Slow server, then Back while loading | Stays on Home, no warning | As expected |
| 12 | Long name, small screen (320 dp wide), text at 130% | Everything readable | The name wraps, and the button can be reached |
| 13 | `.env` values missing | Own message | "Accounts are not set up" |
| 14 | `npx tsc --noEmit`, `npx expo lint` | No errors | No errors |

`profileFromUser` was also run directly with 10 cases, and all passed. Examples: a name with extra spaces, one word, three words, only spaces, not text at all, an emoji, a Hindi name, and a broken date.

## Which fields can be trusted?

| Field | Safe to show to its owner | Safe for deciding access |
|---|---|---|
| `user_metadata.full_name` | Yes | **No.** Users can change it themselves |
| `email`, `created_at` | Yes | Not used for that here |
| `id`, confirmed by the server | Not shown | Yes, inside RLS policies (`auth.uid()`) |
| Access and refresh tokens | **Never** shown or logged | They are the proof of the session |

| Profile | Checking | Offline | Session ended | Missing details |
|---|---|---|---|---|
| ![Profile](a18-profile.png) | ![Checking](a18-checking.png) | ![Offline](a18-offline.png) | ![Session ended](a18-expired.png) | ![Missing details](a18-no-details.png) |
