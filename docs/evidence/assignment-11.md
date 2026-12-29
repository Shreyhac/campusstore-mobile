# Assignment 11: test evidence

Tested on 29 Dec 2026 on an Android emulator (Pixel 9, Android 15) with Expo Go, SDK 58, against the CampusStore Supabase project.

A temporary "Cart test" line on the category screen shows the number of cart rows and units.

| # | Test | Expected | Observed |
|---|---|---|---|
| 1 | Open Stationery after starting the app | Empty cart | "rows 0, units 0" |
| 2 | Tap ADD twice on Spiral Ruled Notebook | One row with count 2 | "rows 1, units 2", card shows "2 in cart" |
| 3 | Add another product also named "Spiral Ruled Notebook" but with a different id | Two separate rows | "rows 2, units 3". The first card stays at 2, the second shows 1 |
| 4 | Go back, open Snacks & Drinks, add Packaged Drinking Water | Cart continues from before | "rows 3, units 4" |
| 5 | Go back, open Stationery again | Counts are kept | Still 2 and 1 in cart, "rows 3, units 4" |
| 6 | Open all 7 categories and `/category/999` | No context error | All opened normally |
| 7 | Close and restart the app | Cart is empty (it is in memory only) | "rows 0, units 0" |
| 8 | `npx tsc --noEmit`, `npx expo lint` | No errors | No errors |

For test 3, a temporary product was added to the database and deleted after the test. Our notebook costs ₹60, not the ₹50 used in the brief's example. The price does not affect this test.

| Same product added twice | After visiting another category |
|---|---|
| ![Added twice](a11-same-product-twice.png) | ![After navigation](a11-after-navigation.png) |
