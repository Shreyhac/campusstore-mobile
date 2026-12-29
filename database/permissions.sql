-- A8: make the catalogue public to read and impossible to change from the app.
-- anon = not signed in. authenticated = signed in (used later, in A17+).

-- STEP 1. Look first: which policies exist already? Expect 0 rows.
-- If you see policies here, do not run step 2 again.
select tablename, policyname, roles, cmd, qual
from pg_policies
where schemaname = 'public' and tablename in ('category', 'products');

-- STEP 2. Select and run from "begin" to "commit", once.
begin;

-- Remove everything, then give back only SELECT.
revoke all privileges on table public.category, public.products
  from public, anon, authenticated;

grant usage on schema public to anon, authenticated;
grant select on table public.category, public.products to anon, authenticated;

alter table public.category enable row level security;
alter table public.products enable row level security;

create policy "Anyone can read categories"
  on public.category for select
  to anon, authenticated
  using (true);

create policy "Anyone can read available products"
  on public.products for select
  to anon, authenticated
  using (is_available = true);

commit;

-- STEP 3. Verify. Run each query on its own.

-- 3a. RLS is on. Expect 2 rows, rowsecurity = true.
select tablename, rowsecurity
from pg_tables
where schemaname = 'public' and tablename in ('category', 'products')
order by tablename;

-- 3b. Expect exactly 2 policies, both with cmd = SELECT.
select tablename, policyname, roles, cmd, qual
from pg_policies
where schemaname = 'public' and tablename in ('category', 'products')
order by tablename;

-- 3c. Expect 4 rows: can_read = true, everything else = false.
select r.role_name, t.table_name,
  has_table_privilege(r.role_name, t.table_name, 'SELECT') as can_read,
  has_table_privilege(r.role_name, t.table_name, 'INSERT') as can_insert,
  has_table_privilege(r.role_name, t.table_name, 'UPDATE') as can_update,
  has_table_privilege(r.role_name, t.table_name, 'DELETE') as can_delete
from (values ('anon'), ('authenticated')) as r (role_name)
cross join (values ('public.category'), ('public.products')) as t (table_name)
order by r.role_name, t.table_name;

-- STEP 4. Row policy demo. Check the public GET in Postman after each update.

-- 4a. Hide one product. Expect 1 row. Postman request 7 now returns [].
update public.products set is_available = false
where name = 'Mini Desk Plant'
returning id, name, is_available;

-- 4b. Bring it back. Expect 1 row. Postman request 7 returns it again.
update public.products set is_available = true
where name = 'Mini Desk Plant'
returning id, name, is_available;
