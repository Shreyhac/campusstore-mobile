-- A6: controlled tests for the constraints.
-- Select and run ONE numbered statement at a time, before seeding.
-- Statements marked "MUST FAIL" are correct when Supabase shows the error.

-- 1. Both tables exist and RLS is on. Expect 2 rows, rowsecurity = true.
select tablename, rowsecurity
from pg_tables
where schemaname = 'public' and tablename in ('category', 'products')
order by tablename;

-- 2. IDs are generated for us. Expect 1 row with an id we did not type.
insert into public.category (name, image)
values ('Test Category', 'https://placehold.co/300x300/png?text=Test')
returning id, name, created_at;

-- 3. A valid product is accepted. Expect 1 row, is_available = true by default.
insert into public.products (name, image, quantity, price, category_id)
select 'Test Product', 'https://placehold.co/300x300/png?text=Test', '1 piece', 10, id
from public.category where name = 'Test Category'
returning id, name, price, category_id, is_available;

-- 4. MUST FAIL: required field is null (not-null constraint).
insert into public.category (name, image)
values (null, 'https://placehold.co/300x300/png?text=Test');

-- 5. MUST FAIL: duplicate category name (unique constraint).
insert into public.category (name, image)
values ('Test Category', 'https://placehold.co/300x300/png?text=Test');

-- 6. MUST FAIL: negative price (check constraint).
insert into public.products (name, image, quantity, price, category_id)
select 'Bad Price', 'https://placehold.co/300x300/png?text=Test', '1 piece', -5, id
from public.category where name = 'Test Category';

-- 7. MUST FAIL: category 999999 does not exist (foreign key).
insert into public.products (name, image, quantity, price, category_id)
values ('Orphan', 'https://placehold.co/300x300/png?text=Test', '1 piece', 10, 999999);

-- 8. MUST FAIL: the category still has a product (on delete restrict).
delete from public.category where name = 'Test Category';

-- 9. Clean up: product first, then its category.
delete from public.products where name = 'Test Product';
delete from public.category where name = 'Test Category';

-- 10. Expect 0 and 0.
select
  (select count(*) from public.category) as categories,
  (select count(*) from public.products) as products;
