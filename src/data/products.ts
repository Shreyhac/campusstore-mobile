// A9 (temporary): products are still local until A10. categoryId matches the ids in our Supabase project.
// A4: the Product model. categoryId links each product to a Category's id.
export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number; // stored as a number; the ₹ sign is added in the UI
  quantity: string; // pack size shown to the student, e.g. "Pack of 2"
  image: string;
};

const IMG = 'https://cdn.dummyjson.com/product-images';

export const products: Product[] = [
  // Stationery
  {
    id: 'p1',
    categoryId: '4',
    name: 'Spiral Ruled Notebook',
    price: 60,
    quantity: '200 pages',
    image: 'https://live.staticflickr.com/2160/2266273563_bcd6c680ea_n.jpg',
  },
  {
    id: 'p2',
    categoryId: '4',
    name: 'Smooth-Grip Ballpoint Pens',
    price: 45,
    quantity: 'Pack of 3',
    image: 'https://live.staticflickr.com/7111/7610269578_4017bb001d_n.jpg',
  },
  {
    id: 'p3',
    categoryId: '4',
    name: 'Colour Pencils for Lab Diagrams',
    price: 120,
    quantity: 'Box of 12',
    image: 'https://live.staticflickr.com/7411/12258455276_8d7f29981a_n.jpg',
  },

  // Snacks & Drinks
  {
    id: 'p4',
    categoryId: '5',
    name: 'Instant Coffee for Late-Night Study',
    price: 185,
    quantity: '100 g jar',
    image: `${IMG}/groceries/nescafe-coffee/thumbnail.webp`,
  },
  {
    id: 'p5',
    categoryId: '5',
    name: 'Mixed Fruit Juice',
    price: 110,
    quantity: '1 L',
    image: `${IMG}/groceries/juice/thumbnail.webp`,
  },
  {
    id: 'p6',
    categoryId: '5',
    name: 'Chilled Cola',
    price: 95,
    quantity: '1.25 L bottle',
    image: `${IMG}/groceries/soft-drinks/thumbnail.webp`,
  },
  {
    id: 'p7',
    categoryId: '5',
    name: 'Packaged Drinking Water',
    price: 20,
    quantity: '1 L bottle',
    image: `${IMG}/groceries/water/thumbnail.webp`,
  },

  // Bottles & Tiffins
  {
    id: 'p8',
    categoryId: '6',
    name: 'Steel Tiffin Box, 3 Tier',
    price: 299,
    quantity: '1 tiffin',
    image: `${IMG}/kitchen-accessories/lunch-box/thumbnail.webp`,
  },
  {
    id: 'p9',
    categoryId: '6',
    name: 'Matte Black Travel Mug',
    price: 349,
    quantity: '350 ml',
    image: `${IMG}/kitchen-accessories/black-aluminium-cup/thumbnail.webp`,
  },

  // Hostel Room
  {
    id: 'p10',
    categoryId: '7',
    name: 'LED Study Desk Lamp',
    price: 649,
    quantity: '1 lamp',
    image: `${IMG}/home-decoration/table-lamp/thumbnail.webp`,
  },
  {
    id: 'p11',
    categoryId: '7',
    name: 'Mini Desk Plant',
    price: 199,
    quantity: '1 pot',
    image: `${IMG}/home-decoration/plant-pot/thumbnail.webp`,
  },
  {
    id: 'p12',
    categoryId: '7',
    name: 'Soft Tissue Box',
    price: 55,
    quantity: '100 pulls',
    image: `${IMG}/groceries/tissue-paper-box/thumbnail.webp`,
  },

  // Study Tech
  {
    id: 'p13',
    categoryId: '8',
    name: 'USB Wall Charger with Cable',
    price: 499,
    quantity: '1 set',
    image: `${IMG}/mobile-accessories/apple-iphone-charger/thumbnail.webp`,
  },
  {
    id: 'p14',
    categoryId: '8',
    name: 'Wireless Neckband Earphones',
    price: 1299,
    quantity: '1 pair',
    image: `${IMG}/mobile-accessories/beats-flex-wireless-earphones/thumbnail.webp`,
  },

  // Sports Corner
  {
    id: 'p15',
    categoryId: '9',
    name: 'Feather Shuttlecocks',
    price: 350,
    quantity: 'Tube of 6',
    image: `${IMG}/sports-accessories/feather-shuttlecock/thumbnail.webp`,
  },
  {
    id: 'p16',
    categoryId: '9',
    name: 'Practice Tennis Balls',
    price: 225,
    quantity: 'Pack of 3',
    image: `${IMG}/sports-accessories/tennis-ball/thumbnail.webp`,
  },
  {
    id: 'p17',
    categoryId: '9',
    name: 'Football, Size 5',
    price: 599,
    quantity: '1 ball',
    image: `${IMG}/sports-accessories/football/thumbnail.webp`,
  },
];
