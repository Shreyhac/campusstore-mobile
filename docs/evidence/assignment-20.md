# Assignment 20: final test evidence

Tested on 30 Dec 2026 on an Android emulator (Pixel 9, Android 15) with Expo Go, SDK 58, against the real `campusstore` project. The two accounts, Asha Test (student1) and Ravi Sample (student2), are made up. "Stand-in" means a copy of the app connected to a small server on the computer, for cases that are hard to cause on purpose.

## Complete flow

| # | Step | Observed |
|---|---|---|
| 1 | Open the app without internet, turn it back on, tap Retry | Error first, then all categories |
| 2 | As a guest: notebook × 2, pens × 1 | 3 items, ₹165.00 |
| 3 | Sign in as Asha | Asha's profile |
| 4 | Go to Home | Basket kept: 3 items, ₹165.00 |
| 5 | Add a bottle of water, open the cart | 4 items, ₹185.00 (120 + 45 + 20) |
| 6 | Log out, press Back | Home, no cart bar, no profile |

| 1. Offline | 2. Guest basket | 3. Profile | 4. Cart | 5. Logged out |
|---|---|---|---|---|
| ![Offline](a20-1-offline-retry.png) | ![Basket](a20-2-guest-basket.png) | ![Profile](a20-3-profile.png) | ![Cart](a20-4-cart.png) | ![Logged out](a20-5-logged-out.png) |

## Permissions

Requests to the live Data API with the publishable key: once as a guest, and once with the session of a signed-in student.

| Request | `anon` | `authenticated` |
|---|---|---|
| Read categories | 200, 7 rows | 200, 7 rows |
| Read products | 200, 23 rows | 200, 23 rows |
| Insert, update, delete a category | 401, `42501` permission denied (all 3) | 403, `42501` permission denied (all 3) |
| Insert, update, delete a product | 401, `42501` permission denied (all 3) | 403, `42501` permission denied (all 3) |

In the database: RLS is on for both tables, there are only two policies, both `SELECT`, and neither role has insert, update, delete or truncate. A checksum of both tables was the same before and after all tests.

## Test matrix

| # | Test | Expected | Observed |
|---|---|---|---|
| 1 | No `.env`: Home, a category, Account | Clear message, no crash | "Supabase is not configured..." on Home and category, "Accounts are not set up" on the profile |
| 2 | Offline: Home | Error with Retry | As expected. Retry (double tap) loads the grid once online |
| 3 | Offline: category, with a product in the cart | Error with Retry, cart kept | As expected. Retry while still offline shows the error again |
| 4 | `/category/999` and `/category/abc` | "Category not found" | As expected |
| 5 | Wrong password | Short message, not signed in | "Wrong email or password." |
| 6 | Sign up without a session (stand-in) | Not signed in | "Check your email to confirm your account, then sign in. You are not signed in yet." Account still opens the form |
| 7 | Close and reopen the app as Ravi | Still signed in, empty cart | Ravi's profile, no cart bar |
| 8 | Asha logs out, Ravi signs in | Nothing from Asha | Only Ravi's details |
| 9 | Saved session is old and the login service does not answer (stand-in) | Catalogue still loads | **Failed first (only a spinner for more than 30 seconds), passes after fix 1** |
| 10 | Small screen (320 dp wide), text at 130%, offline | Message and Retry fit | As expected |
| 11 | `npx tsc --noEmit`, `npx expo lint`, web build | No errors | No errors |
| 12 | Search all files and the Git history for keys, the project address, passwords and `.env` | None | None |

Offline sign in and offline logout did not change in this milestone. They are recorded in [Assignment 17](assignment-17.md) and [Assignment 19](assignment-19.md).

| No `.env` | Second account | Old session (stand-in) |
|---|---|---|
| ![No env](a20-no-env.png) | ![Second account](a20-second-account.png) | ![Old session](a20-old-session.png) |

## Fresh setup from the README

1. A new folder with only the files that are in Git, so without `.env` and `node_modules`.
2. `npm install`, `npx tsc --noEmit` and `npx expo lint`: no errors.
3. All database steps, in the README order, on a new and empty PostgreSQL 15 database: 7 categories and 23 products, the same catalogue as the live one. Both roles can read, and updates are refused.
4. `.env` filled in from `.env.example` with the two public values: the app shows the live catalogue.

Step 3 used a local database, not a second Supabase project.

![Fresh setup](a20-fresh-setup.png)

## Fixes and improvements

1. **An old session blocked the catalogue.** The Supabase client holds back every request while it renews an old session. If the login service did not answer, Home showed only a spinner, although browsing needs no account. The catalogue now has its own client that always reads as a guest and does not wait for the session.
2. **Retry on Home and category screens.** Before, the student had to reopen the app or the screen.
3. **Wrong text without `.env`.** The profile said "You can still browse and fill your cart", which is not possible without a catalogue. It now says what to set up.

## AI-assisted review (optional)

- **Accepted:** separate the public catalogue from the session (fix 1). Checked with test 9, before and after the change.
- **Rejected:** keep one client and stop waiting after a few seconds. The student would then see an error although the catalogue is available.

Not tested: iOS (no simulator on this computer) and a full session with a screen reader turned on.
