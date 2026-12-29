# Assignment 10: test evidence

Tested on 29 Dec 2026 on an Android emulator (Pixel 9, Android 15) with Expo Go, SDK 58, against the CampusStore Supabase project.

| # | Test | Expected | Observed |
|---|---|---|---|
| 1 | Open Stationery, Snacks & Drinks, Bottles & Tiffins, Sports Corner | Only that category's products | 3, 4, 3 and 5 products, all from the right category |
| 2 | Insert a temporary product into Stationery, reopen it | New product shows without a code change | Count went from 3 to 4 and the product showed. It was deleted afterwards |
| 3 | Change the notebook's price from 60 to 65, reopen Stationery | New price shows | ₹65 showed. It was changed back to 60 afterwards |
| 4 | Odd number of products (3 and 5) | Last card keeps normal width, count excludes the empty cell | Equal-width cards, headers say 3 and 5 |
| 5 | Lab Supplies | Empty state | "0 items" and "Nothing here yet" |
| 6 | `/category/999` and `/category/abc` | Not found, no crash | "Category not found" for both |
| 7 | While products are loading (local test server with a delay) | Loading state | Spinner with "Loading products..." |
| 8 | Products request fails (local test server) | Error, not an empty category | "Could not load this category" with the server's message |
| 9 | Turn off the internet while the app is open, open a category | Readable error | "Could not load this category. Check your internet connection, then open this category again." |
| 10 | Turn the internet back on, open a category | Works again | Products load without restarting the app |
| 11 | No `.env` file (separate copy of the app) | Readable error, no crash | "Supabase is not configured. Copy .env.example to .env and add your values." |
| 12 | Tap ADD | Alert names that product, no cart | "Spiral Ruled Notebook (200 pages, ₹60) will go into your cart..." |
| 13 | Switch from one category to another, then Back and tabs | No products from the previous category, navigation works | As expected |
| 14 | Search for `src/data` imports | None | `src/data` is deleted and nothing imports it |
| 15 | `npx tsc --noEmit`, `npx expo lint` | No errors | No errors |

**Fixed while testing**

- **Endless loading:** when the internet dropped while the app was open, the spinner was still going after 33 seconds, and the app stayed stuck after the internet returned. It was waiting on a dead connection. `utils/supabase.ts` now limits each request to 10 seconds, does not retry, and uses a new connection for each request.
- **Prices with paise:** ₹12.5 is now shown as ₹12.50.

| Odd number of products | After the database edits | Loading | Offline |
|---|---|---|---|
| ![Odd grid](a10-odd-grid.png) | ![Edited](a10-database-edit.png) | ![Loading](a10-loading.png) | ![Offline](a10-offline.png) |
