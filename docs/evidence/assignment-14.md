# Assignment 14: test evidence

Tested on 29 Dec 2026 on an Android emulator (Pixel 9, Android 15) with Expo Go, SDK 58, against the CampusStore Supabase project. For tests 1 to 5, an ₹80 "Test Notebook" and a ₹25 "Test Pen" were added to the database and deleted after the test.

| # | Test | Expected | Observed |
|---|---|---|---|
| 1 | ₹80 × 2 and ₹25 × 3, open the cart | 5 items, 2 rows, ₹235.00 | 5 items, 2 rows (₹160.00 and ₹75.00), total ₹235.00 |
| 2 | Clear Cart → Cancel | No change | Still 5 items, ₹235.00 |
| 3 | Remove the ₹80 row | ₹75.00 remains | Only Test Pen is left, 3 items, ₹75.00 |
| 4 | Back to the category | Same cart | Test Notebook shows ADD, Test Pen shows 3, bar shows ₹75.00 |
| 5 | In the cart, plus once, then minus down to zero | ₹100.00, then the empty view | 4 items, ₹100.00, then "Your cart is empty" with no total |
| 6 | Start Shopping | Home opens, no bar | Home opened without a bar |
| 7 | Five products from two categories | All rows can be reached, total is right | Last row is fully visible. 20 + 95 + 185 + 110 + 60 = ₹470.00 |
| 8 | Clear Cart → Clear, then Back | Empty view, hidden bar, ADD on every card | As expected |
| 9 | Add a product after clearing | Cart starts again | 1 item, ₹60.00 |
| 10 | Small screen (320 dp wide) with text at 130% | Everything fits | Row, total and buttons fit |
| 11 | `npx tsc --noEmit`, `npx expo lint` | No errors | No errors |

| Cart | Clear confirmation | Empty cart | Five products | Small screen |
|---|---|---|---|---|
| ![Cart](a14-cart.png) | ![Confirm](a14-clear-confirm.png) | ![Empty](a14-empty.png) | ![Long cart](a14-long-cart.png) | ![Small screen](a14-small-screen.png) |
