# Assignment 13: test evidence

Tested on 29 Dec 2026 on an Android emulator (Pixel 9, Android 15) with Expo Go, SDK 58, against the CampusStore Supabase project. For the sample basket, a ₹50 "Test Notebook" and a ₹30 "Test Pen" were added to the database and deleted after the test.

| # | Test | Expected | Observed |
|---|---|---|---|
| 1 | Two ₹50 notebooks and one ₹30 pen | 3 items, ₹130.00 | 3 items, ₹130.00 (50 × 2 + 30 × 1) |
| 2 | Go back to Home | Same summary | 3 items, ₹130.00 |
| 3 | Open the category again and take one notebook away | 2 items, ₹80.00 | 2 items, ₹80.00 |
| 4 | Tap View Cart, then Back | Cart opens, and the basket is kept | Cart page shows the same totals. After Back nothing has changed |
| 5 | Remove the last unit | Bar disappears immediately | Bar disappeared and the card shows ADD |
| 6 | Scroll to the end of a list of 5 products with the bar showing | Last product can be reached | Test Pen and its buttons are fully visible above the bar |
| 7 | Scroll to the end of Home with the bar showing | Last category can be reached, tabs are not covered | Lab Supplies is fully visible, and the tabs are below the bar |
| 8 | Tap View Cart, a category card or the Explore link twice quickly, then Back once | Back to the previous screen | Works after the fix below |
| 9 | `npx tsc --noEmit`, `npx expo lint` | No errors | No errors |

**Fixed while testing**

- **Screen opened twice:** a quick double tap on View Cart or on a category card opened the screen twice, so Back had to be pressed twice. These buttons now use `router.navigate` instead of `router.push`.
- **Empty strip on Home:** the first version left a gap above the tab bar on Android.

Not tested on iOS: there is no iOS simulator on this computer.

| Sample basket | Home | Category | Last product above the bar |
|---|---|---|---|
| ![Three items](a13-three-items.png) | ![Home](a13-home-bar.png) | ![Category](a13-category-bar.png) | ![Last product](a13-last-product.png) |
