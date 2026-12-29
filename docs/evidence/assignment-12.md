# Assignment 12: test evidence

Tested on 29 Dec 2026 on an Android emulator (Pixel 9, Android 15) with Expo Go, SDK 58, against the CampusStore Supabase project.

| # | Test | Expected | Observed |
|---|---|---|---|
| 1 | ADD → plus → minus → minus on Spiral Ruled Notebook | 1 → 2 → 1 → ADD | 1 → 2 → 1 → ADD, and the cart went back to 0 rows |
| 2 | Tap ADD, then plus five times quickly | Count is 6 | 6. The five taps were sent one after another in 57 ms |
| 3 | Five `addToCart` calls inside one press (separate copy with a test button) | No add is lost | Count went from 0 to 5 |
| 4 | `decrementQuantity("no-such-id")` with two products in the cart (same test copy) | Nothing changes | Counts stayed at 5 and 1 |
| 5 | Add a drink in Snacks & Drinks, go back to Stationery | Buttons show the same cart | Notebook still shows 2, "rows 2, units 3" |
| 6 | Tap plus, minus and ADD | The app stays on the same screen | No navigation happened |
| 7 | Small screen (320 dp wide) with text at 130% | Buttons still fit and can be read | "− 12 +" fits inside the card |
| 8 | `npx tsc --noEmit`, `npx expo lint` | No errors | No errors |

| Five quick taps after ADD | After visiting another category | Small screen, large text |
|---|---|---|
| ![Rapid taps](a12-rapid-taps.png) | ![After navigation](a12-after-navigation.png) | ![Small screen](a12-small-screen.png) |
