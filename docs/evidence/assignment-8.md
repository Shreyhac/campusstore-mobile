# Assignment 8: test evidence

`database/permissions.sql` was run on the CampusStore Supabase project on 29 Dec 2026, using the Supabase CLI. The Postman collection was run against the live API with the publishable key, using Newman (Postman's command-line runner). Full output: [a8-newman-run.txt](a8-newman-run.txt).

| Where | Test | Expected | Observed |
|---|---|---|---|
| SQL 3a | RLS on both tables | `true`, `true` | `true`, `true` |
| SQL 3b | Policies | 2, both `SELECT` | 2 policies, both `SELECT` |
| SQL 3c | Privileges of `anon` and `authenticated` | Read true; insert, update, delete false | All 4 rows: read true; insert, update, delete false |
| Postman 1 | All categories | 200, 7 rows | 200, 7 rows |
| Postman 2 | All products | 200, 23 rows | 200, 23 rows |
| Postman 3 | Products in Sports Corner | 200, 5 rows | 200, 5 rows, all in category 9 |
| Postman 4 | Below ₹100, sorted | 200, 5 rows from ₹20 to ₹95 | 200, 5 rows from ₹20 to ₹95 |
| Postman 5 | Guest PATCH of a price | 401 or 403, code `42501` | 401, code `42501`: permission denied for table products |
| Postman 6 | Price after the PATCH | 200, unchanged | 200, still ₹60 |
| Postman 7 | After hiding Mini Desk Plant (SQL 4a) | 200, `[]` | 200, `[]` |
| Postman 7 | After restoring it (SQL 4b) | 200, 1 row | 200, 1 row |

Images (Newman output, with the project URL and key hidden):

- `a8-get-products.png`: a successful GET
- `a8-patch-denied.png`: the denied PATCH
