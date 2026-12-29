# Assignment 6: test evidence

`database/schema.sql` and each statement of `database/schema_checks.sql` were run on the CampusStore Supabase project on 29 Dec 2026, using the Supabase CLI.

| # | Test | Expected | Observed |
|---|---|---|---|
| 1 | Both tables exist, RLS on | 2 rows, `rowsecurity = true` | 2 rows, both `true` |
| 2 | Insert a category without an id | An id is generated | Accepted, generated id 1 |
| 3 | Insert a valid product | Accepted, `is_available = true` | Accepted, `is_available = true` |
| 4 | Category name is null | Rejected: not-null constraint | Error 23502: null value in column "name" violates not-null constraint |
| 5 | Same category name twice | Rejected: `category_name_key` | Error 23505: violates unique constraint `category_name_key` |
| 6 | Price of -5 | Rejected: `products_price_check` | Error 23514: violates check constraint `products_price_check` |
| 7 | Product in category 999999 | Rejected: `products_category_id_fkey` | Error 23503: violates foreign key constraint `products_category_id_fkey` |
| 8 | Delete a category that has a product | Rejected: `products_category_id_fkey` | Error 23503: violates foreign key constraint `products_category_id_fkey` |
| 10 | After clean-up | 0 categories, 0 products | 0 and 0 |
| 11 | Open the app | Works as in A5, still on local arrays | No change in `src/` since `assignment-5`; typecheck passes |

Screenshots (save in this folder):

- `a6-tables.png`: both tables in Table Editor
- `a6-rejected.png`: the negative price or invalid category error
