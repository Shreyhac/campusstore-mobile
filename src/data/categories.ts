// A2: the Category model and the local list of categories shown on Home.
export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: 'stationery',
    name: 'Stationery',
    image: 'https://live.staticflickr.com/2160/2266273563_bcd6c680ea_n.jpg',
  },
  {
    id: 'snacks',
    name: 'Snacks & Drinks',
    image: 'https://cdn.dummyjson.com/product-images/groceries/soft-drinks/thumbnail.webp',
  },
  {
    id: 'bottles',
    name: 'Bottles & Tiffins',
    image: 'https://cdn.dummyjson.com/product-images/kitchen-accessories/lunch-box/thumbnail.webp',
  },
  {
    id: 'room',
    name: 'Hostel Room',
    image: 'https://cdn.dummyjson.com/product-images/home-decoration/table-lamp/thumbnail.webp',
  },
  {
    id: 'tech',
    name: 'Study Tech',
    image:
      'https://cdn.dummyjson.com/product-images/mobile-accessories/beats-flex-wireless-earphones/thumbnail.webp',
  },
  {
    id: 'sports',
    name: 'Sports Corner',
    image:
      'https://cdn.dummyjson.com/product-images/sports-accessories/feather-shuttlecock/thumbnail.webp',
  },
  {
    // A5: a real category that has NO products yet, used to test the empty state.
    id: 'lab',
    name: 'Lab Supplies',
    image: 'https://cdn.dummyjson.com/product-images/kitchen-accessories/glass/thumbnail.webp',
  },
];
