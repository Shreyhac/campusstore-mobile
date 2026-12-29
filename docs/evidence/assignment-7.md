# Assignment 7: test evidence

`database/seed.sql` and each query of `database/queries.sql` were run on the CampusStore Supabase project on 29 Dec 2026, using the Supabase CLI. Expected values include the product added in Table Editor.

| Query | Question | Expected | Observed |
|---|---|---|---|
| seed | First run of `seed.sql` | 7 categories, 22 products | 7 categories, 22 products |
| seed | Second run of `seed.sql` | Same totals, no duplicates | 7 categories, 22 products |
| manual | Magnetic Power Bank added in Table Editor | 23 products | 23 products, new row has id 26 |
| 1a, 1b | List everything | 7 categories, 23 products | 7 categories, 23 products |
| 2 | Products in Sports Corner | 5 products | 5 products |
| 3 | Name contains "PEN" | Ballpoint Pens, Colour Pencils | Colour Pencils for Lab Diagrams, Smooth-Grip Ballpoint Pens |
| 4a | Below ₹100, cheapest first | Water 20, Pens 45, Tissue 55, Notebook 60, Cola 95 | Water 20, Pens 45, Tissue 55, Notebook 60, Cola 95 |
| 4b | All products by price | Starts at ₹20, ends at ₹1450 | Starts at ₹20 (Water), ends at ₹1450 (Cricket Bat) |
| 5 | Join to category names | 23 rows, each with a category | 23 rows, each with a category |
| 6 | Products per category | Stationery 3, Snacks 4, Bottles 3, Room 4, Tech 4, Sports 5, Lab 0 | Stationery 3, Snacks 4, Bottles 3, Room 4, Tech 4, Sports 5, Lab 0 |
| 7b | Update one image | Exactly 1 row returned | 1 row: Wireless Charging Pad (id 19) |
| 7c | Placeholder images left | 0 | 0 |
| app | Open the app | Works as in A5, still on local arrays | No change in `src/` since `assignment-5`; typecheck passes |

Screenshots (save in this folder):

- `a7-products.png`: the products table with data
- `a7-count-per-category.png`: result of query 6
