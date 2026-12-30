# Assignment 19: test evidence

Tested on 29 Dec 2026 on an Android emulator (Pixel 9, Android 15) with Expo Go, SDK 58. Two disposable accounts were used on the real `campusstore` project: Asha Test (student1) and Ravi Sample (student2). Both people are made up.

## Account-switching sequence

| # | Step | Expected | Observed |
|---|---|---|---|
| 1 | Sign in as Asha, fully close the app, open it, tap Account | Still signed in | Asha's profile |
| 2 | Add a notebook, open the profile, double-tap Log Out | Account form, empty cart | As expected |
| 3 | Android Back after logging out | No profile | Home, without the cart bar |
| 4 | Open `/profile` with a link | No profile | The account form |
| 5 | As a guest, add a notebook | Browsing works without an account | 1 item, ₹60.00 |
| 6 | Sign up as Ravi | Only Ravi's details, and the guest's cart is kept | Ravi Sample, student2, 1 item in the cart |
| 7 | Without logging out, open `/signup` with a link and sign in as Asha | Only Asha's details, and Ravi's cart is gone | Asha Test, student1, no cart bar |
| 8 | Airplane mode, then Log Out | Honest message | "You are logged out on this phone. There was no connection, so the server was not told." |
| 9 | Internet back, reopen the app, tap Account | Still logged out | The account form |

## With a stand-in server

These cases are hard to cause on purpose, so a copy of the app was connected to a small server on the computer.

| # | Test | Expected | Observed |
|---|---|---|---|
| 10 | The phone cannot delete the saved session | Error, still signed in | "Could not log out. You are still signed in. Please try again." |
| 11 | App in front, with a session that is about to end | Renewed | Renewed within 30 seconds |
| 12 | App in the background for 40 seconds | Not renewed | No request reached the server |
| 13 | App back in front | Renewed again | Renewed at once |

## Code checks

| # | Check | Result |
|---|---|---|
| 14 | Search for own storage writes, `console` and saved login flags | None. Only the Supabase client uses AsyncStorage |
| 15 | `npx tsc --noEmit`, `npx expo lint` | No errors |

| After a restart | Second account | Logged out | Logged out offline | Logout failed |
|---|---|---|---|---|
| ![Restart](a19-after-restart.png) | ![Second account](a19-second-account.png) | ![Logged out](a19-logged-out.png) | ![Offline](a19-offline-logout.png) | ![Failed](a19-logout-failed.png) |
