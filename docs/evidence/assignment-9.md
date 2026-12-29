# Assignment 9: test evidence

Tested on 29 Dec 2026 on an Android emulator (Pixel 9, Android 15) with Expo Go, SDK 58, against the CampusStore Supabase project.

| # | Test | Expected | Observed |
|---|---|---|---|
| 1 | Open the app | Categories load from Supabase | All 7 categories show, in id order |
| 2 | Rename Lab Supplies to "Lab and Safety" in the database, reopen the app | New name shows without a code change | "Lab and Safety" showed. Renamed back, and "Lab Supplies" returned |
| 3 | While the request is running | Loading state | Spinner with "Loading categories..." |
| 4 | Turn off Wi-Fi and mobile data, open the app | Readable error, no local fallback | "Could not load categories. Check your internet connection, then reopen the app." |
| 5 | Server answers with an error (local test server) | Error, not an empty shop | "Could not load categories" with the server's message |
| 6 | Server answers with no rows (local test server) | Empty state | "No categories yet" |
| 7 | No `.env` file (separate copy of the app) | Readable error, no crash | "Supabase is not configured. Copy .env.example to .env and add your values." |
| 8 | Tap Stationery, then Back | Right category opens, Back returns Home | Stationery with 3 products, then Home |
| 9 | Type "pens" in search | Preview and Clear button show | "Searching for: pens" and Clear show |
| 10 | Explore → empty category, invalid category | Different screens | "Nothing here yet" and "Category not found" |
| 11 | `npx tsc --noEmit`, `npx expo lint` | No errors | No errors |
| 12 | `.env` and secret keys | Not in Git | `.env` is ignored; only `.env.example` with empty values is committed |

**Fixed while testing:** the first version of test 4 showed a raw Java error that included the project address. Home now checks for status 0 (the request never reached the server) and shows a clear message instead.

Images:

| Live categories | After the database edit | Empty catalogue | Offline | No `.env` |
|---|---|---|---|---|
| ![Live](a9-home-live.png) | ![Edited](a9-database-edit.png) | ![Empty](a9-empty.png) | ![Offline](a9-offline.png) | ![Not configured](a9-not-configured.png) |
