-- A7: seed the campus catalogue: 7 categories and 22 products.
-- Safe to run again: rows that already exist are skipped.
-- Images marked TEMPORARY are placeholders, not real product photos.

begin;

insert into public.category (name, image)
values
  ('Stationery',        'https://live.staticflickr.com/2160/2266273563_bcd6c680ea_n.jpg'),
  ('Snacks & Drinks',   'https://cdn.dummyjson.com/product-images/groceries/soft-drinks/thumbnail.webp'),
  ('Bottles & Tiffins', 'https://cdn.dummyjson.com/product-images/kitchen-accessories/lunch-box/thumbnail.webp'),
  ('Hostel Room',       'https://cdn.dummyjson.com/product-images/home-decoration/table-lamp/thumbnail.webp'),
  ('Study Tech',        'https://cdn.dummyjson.com/product-images/mobile-accessories/beats-flex-wireless-earphones/thumbnail.webp'),
  ('Sports Corner',     'https://cdn.dummyjson.com/product-images/sports-accessories/feather-shuttlecock/thumbnail.webp'),
  -- Lab Supplies has no products on purpose, to test the empty state.
  ('Lab Supplies',      'https://cdn.dummyjson.com/product-images/kitchen-accessories/glass/thumbnail.webp')
on conflict (name) do nothing;

-- Each product names its category. The join looks up the real generated id,
-- so we never assume that Stationery is id 1.
insert into public.products (name, category_id, quantity, price, image)
select v.name, c.id, v.quantity, v.price, v.image
from (
  values
    -- Stationery: 3 (odd)
    ('Stationery', 'Spiral Ruled Notebook', '200 pages', 60, 'https://live.staticflickr.com/2160/2266273563_bcd6c680ea_n.jpg'),
    ('Stationery', 'Smooth-Grip Ballpoint Pens', 'Pack of 3', 45, 'https://live.staticflickr.com/7111/7610269578_4017bb001d_n.jpg'),
    ('Stationery', 'Colour Pencils for Lab Diagrams', 'Box of 12', 120, 'https://live.staticflickr.com/7411/12258455276_8d7f29981a_n.jpg'),

    -- Snacks & Drinks: 4
    ('Snacks & Drinks', 'Instant Coffee for Late-Night Study', '100 g jar', 185, 'https://cdn.dummyjson.com/product-images/groceries/nescafe-coffee/thumbnail.webp'),
    ('Snacks & Drinks', 'Mixed Fruit Juice', '1 L', 110, 'https://cdn.dummyjson.com/product-images/groceries/juice/thumbnail.webp'),
    ('Snacks & Drinks', 'Chilled Cola', '1.25 L bottle', 95, 'https://cdn.dummyjson.com/product-images/groceries/soft-drinks/thumbnail.webp'),
    ('Snacks & Drinks', 'Packaged Drinking Water', '1 L bottle', 20, 'https://cdn.dummyjson.com/product-images/groceries/water/thumbnail.webp'),

    -- Bottles & Tiffins: 3 (odd)
    ('Bottles & Tiffins', 'Steel Tiffin Box, 3 Tier', '1 tiffin', 299, 'https://cdn.dummyjson.com/product-images/kitchen-accessories/lunch-box/thumbnail.webp'),
    ('Bottles & Tiffins', 'Matte Black Travel Mug', '350 ml', 349, 'https://cdn.dummyjson.com/product-images/kitchen-accessories/black-aluminium-cup/thumbnail.webp'),
    ('Bottles & Tiffins', 'Hostel Mess Plate', '1 plate', 149, 'https://cdn.dummyjson.com/product-images/kitchen-accessories/plate/thumbnail.webp'),

    -- Hostel Room: 4
    ('Hostel Room', 'LED Study Desk Lamp', '1 lamp', 649, 'https://cdn.dummyjson.com/product-images/home-decoration/table-lamp/thumbnail.webp'),
    ('Hostel Room', 'Mini Desk Plant', '1 pot', 199, 'https://cdn.dummyjson.com/product-images/home-decoration/plant-pot/thumbnail.webp'),
    ('Hostel Room', 'Soft Tissue Box', '100 pulls', 55, 'https://cdn.dummyjson.com/product-images/groceries/tissue-paper-box/thumbnail.webp'),
    ('Hostel Room', 'Family Tree Photo Frame', '1 frame', 249, 'https://cdn.dummyjson.com/product-images/home-decoration/family-tree-photo-frame/thumbnail.webp'),

    -- Study Tech: 3 here, plus 1 added by hand in Table Editor (see README)
    ('Study Tech', 'USB Wall Charger with Cable', '1 set', 499, 'https://cdn.dummyjson.com/product-images/mobile-accessories/apple-iphone-charger/thumbnail.webp'),
    ('Study Tech', 'Wireless Neckband Earphones', '1 pair', 1299, 'https://cdn.dummyjson.com/product-images/mobile-accessories/beats-flex-wireless-earphones/thumbnail.webp'),
    -- TEMPORARY image: replaced by the targeted UPDATE in queries.sql
    ('Study Tech', 'Wireless Charging Pad', '1 pad', 899, 'https://placehold.co/300x300/png?text=Charging+Pad'),

    -- Sports Corner: 5 (odd)
    ('Sports Corner', 'Feather Shuttlecocks', 'Tube of 6', 350, 'https://cdn.dummyjson.com/product-images/sports-accessories/feather-shuttlecock/thumbnail.webp'),
    ('Sports Corner', 'Practice Tennis Balls', 'Pack of 3', 225, 'https://cdn.dummyjson.com/product-images/sports-accessories/tennis-ball/thumbnail.webp'),
    ('Sports Corner', 'Football, Size 5', '1 ball', 599, 'https://cdn.dummyjson.com/product-images/sports-accessories/football/thumbnail.webp'),
    ('Sports Corner', 'Leather Cricket Ball', '1 ball', 180, 'https://cdn.dummyjson.com/product-images/sports-accessories/cricket-ball/thumbnail.webp'),
    ('Sports Corner', 'Hostel League Cricket Bat', '1 bat', 1450, 'https://cdn.dummyjson.com/product-images/sports-accessories/cricket-bat/thumbnail.webp')
) as v (category_name, name, quantity, price, image)
join public.category as c on c.name = v.category_name
-- Skip a product that is already in that category, so a second run adds nothing.
where not exists (
  select 1 from public.products as p
  where p.name = v.name and p.category_id = c.id
);

commit;

-- Expect 7 categories and 22 products (23 once the Table Editor product is added).
select
  (select count(*) from public.category) as categories,
  (select count(*) from public.products) as products;
