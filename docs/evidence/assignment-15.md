# Assignment 15: regression matrix

Tested on 29 Dec 2026 on an Android emulator (Pixel 9, Android 15) with Expo Go, SDK 58, against the CampusStore Supabase project.

## Full shopping flow

| Step | Category card | Bar | Cart |
|---|---|---|---|
| Notebook × 2 (Stationery), cola × 1 and coffee × 1 (Snacks & Drinks) | Cola 1, coffee 1 | 4 items, ₹400.00 on the category screen and on Home | 3 rows, 4 items, ₹400.00 |
| In the cart: notebook up to 3, remove cola | Cola shows ADD, coffee 1 | 4 items, ₹365.00 | 2 rows, 4 items, ₹365.00 |

| 1. Category | 2. Home | 3. Cart | 4. Adjusted | 5. Return |
|---|---|---|---|---|
| ![Category](a15-1-category.png) | ![Home](a15-2-home.png) | ![Cart](a15-3-cart.png) | ![Adjusted](a15-4-adjusted.png) | ![Return](a15-5-return.png) |

## Regression matrix

| # | Test | Expected | Observed |
|---|---|---|---|
| 1 | Double tap Remove in a cart of 4 | One product removed | **Failed first (2 removed), passes after fix 1** |
| 2 | Double tap minus on a row with count 1 | One product removed | **Failed first (2 removed), passes after fix 1** |
| 3 | Three quick taps on plus, one on minus, two separate removes | Nothing is lost | Count went 1 → 3, and both removes worked |
| 4 | Change a price in the database, reopen the category, tap plus | Cart uses the price on the card | **Failed first (₹60 instead of ₹65), passes after fix 2** |
| 5 | Clear the cart, then add again | Works | Bar disappeared, then showed the new product |
| 6 | Lab Supplies (no products), with a full cart | "Nothing here yet" | As expected, bar still shows ₹365.00 |
| 7 | `/category/999` | "Category not found" | As expected |
| 8 | Internet off, open a category | "Could not load this category" | As expected |
| 9 | Internet off, open the cart | Cart still works | All rows and the total show |
| 10 | Server returns no categories (local test server) | "No categories yet", no made-up products | As expected |
| 11 | Open `/cart` directly after a cold start, Start Shopping | Empty view, then Home | As expected |
| 12 | Close and restart the app | Cart is empty | As expected |
| 13 | Compare a checksum of both tables before and after the cart tests | No change | Identical |
| 14 | Odd (3) and even (4) number of products | Equal-width cards | As expected |
| 15 | Small screen (320 dp wide), text at 130%, count 12 | Fits | As expected |
| 16 | `npx tsc --noEmit`, `npx expo lint` | No errors | No errors |

## Bugs fixed

1. **Double tap removed two products.** When a row disappears, the next row moves up under the finger, so the second tap hit the wrong product. The cart screen now ignores Remove and minus for half a second after a row is removed.
2. **Old price after a price change.** The product card showed ₹65 but plus still charged ₹60, because the row kept its first copy of the product. `addToCart` now stores the product from the latest tap.

## Accessibility and layout

- Every product button has a label that names its product, for example "Remove one Chilled Cola" and "Remove Chilled Cola from cart".
- ADD, View Cart, Remove and Clear Cart are now 48 dp high (they were 40 to 44). Minus and plus are 44 dp wide, so the count still fits on a small phone.
- Screen titles and section titles are marked as headings for screen readers.
- List keys are product ids. The empty layout cell has its own key.

Not tested: iOS (no simulator on this computer) and a full session with a screen reader turned on.

| Offline with a full cart | Small screen, large text |
|---|---|
| ![Offline](a15-offline.png) | ![Small screen](a15-small-screen.png) |
