import type { Category } from '@/types/category';

// A9 (temporary): Home now loads its categories from Supabase. Only the category screen still
// uses this list, for its title. The ids match the generated ids in our Supabase project.
// A10 removes this file.
export const categories: Category[] = [
  {
    id: '4',
    name: 'Stationery',
    image: 'https://live.staticflickr.com/2160/2266273563_bcd6c680ea_n.jpg',
  },
  {
    id: '5',
    name: 'Snacks & Drinks',
    image: 'https://cdn.dummyjson.com/product-images/groceries/soft-drinks/thumbnail.webp',
  },
  {
    id: '6',
    name: 'Bottles & Tiffins',
    image: 'https://cdn.dummyjson.com/product-images/kitchen-accessories/lunch-box/thumbnail.webp',
  },
  {
    id: '7',
    name: 'Hostel Room',
    image: 'https://cdn.dummyjson.com/product-images/home-decoration/table-lamp/thumbnail.webp',
  },
  {
    id: '8',
    name: 'Study Tech',
    image:
      'https://cdn.dummyjson.com/product-images/mobile-accessories/beats-flex-wireless-earphones/thumbnail.webp',
  },
  {
    id: '9',
    name: 'Sports Corner',
    image:
      'https://cdn.dummyjson.com/product-images/sports-accessories/feather-shuttlecock/thumbnail.webp',
  },
  {
    // A5: a real category that has NO products yet, used to test the empty state.
    id: '10',
    name: 'Lab Supplies',
    image: 'https://cdn.dummyjson.com/product-images/kitchen-accessories/glass/thumbnail.webp',
  },
];
