-- A7: everyday stock-listing questions.
-- Select and run ONE query at a time (SQL Editor only shows the last result).

-- 1a. All categories.
select id, name, image from public.category order by id;

-- 1b. All products.
select id, name, quantity, price, category_id from public.products order by id;

-- 2. Products in one category. The subquery finds the id from the name.
select id, name, quantity, price
from public.products
where category_id = (select id from public.category where name = 'Sports Corner')
order by name;

-- 3. Case-insensitive partial name search: 'PEN' matches Pens and Pencils.
select id, name, price
from public.products
where name ilike '%PEN%'
order by name;

-- 4a. Products below ₹100.
select id, name, price from public.products where price < 100 order by price asc;

-- 4b. All products, cheapest first.
select id, name, price from public.products order by price asc;

-- 5. JOIN: each product with its category name.
select p.name as product, c.name as category, p.price
from public.products as p
join public.category as c on c.id = p.category_id
order by c.name, p.name;

-- 6. Products per category. LEFT JOIN keeps Lab Supplies, which has 0.
--    count(p.id) skips nulls; count(*) would wrongly give Lab Supplies 1.
select c.name as category, count(p.id) as total_products
from public.category as c
left join public.products as p on p.category_id = c.id
group by c.id, c.name
order by c.id;

-- 7a. Before the update: note the id and the temporary image.
select id, name, image from public.products where name = 'Wireless Charging Pad';

-- 7b. Targeted update of ONE product. RETURNING must show exactly 1 row.
update public.products
set image = 'https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpower-wireless-charger/thumbnail.webp'
where name = 'Wireless Charging Pad'
  and category_id = (select id from public.category where name = 'Study Tech')
returning id, name, image;

-- 7c. No other product changed: expect 0 placeholder images left.
select count(*) as placeholder_images
from public.products
where image like 'https://placehold.co/%';
