# CampusStore 🎒

A mobile app for browsing campus essentials (stationery, snacks, bottles and tiffins, hostel-room gear, study tech and sports items), built with **Expo + React Native + TypeScript + Expo Router**.

It is a **browsing app only**: there is no login, backend, cart or checkout. All data is local.

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with **Expo Go**, or press `a` for an Android emulator, `i` for an iOS simulator, or `w` for web.

## What's new in assignment-4

- **`src/data/products.ts`** exports the `Product` type and **17 campus products** across the 6 categories (at least 2 each). Every `categoryId` matches a real `Category.id`.
- **`src/components/ProductCard.tsx`** is a reusable card with props `product: Product` and `onAdd: (product: Product) => void`. It shows the image, the name (max 2 lines), the pack size, the `₹` price and an **ADD** button.
- The category screen uses `products.filter(product => product.categoryId === id)` and renders the cards with **ScrollView + map** and `key={product.id}` (FlatList comes in A5).
- **ADD** shows an Alert naming that product and saying the cart is coming soon. There is no cart state, counter or storage.
- Unknown category ids still show "Category not found".

## TypeScript models

```ts
// src/data/categories.ts
export type Category = {
  id: string;
  name: string;
  image: string;
};
```

```ts
// src/data/products.ts
export type Product = {
  id: string;
  categoryId: string; // must match a Category.id
  name: string;
  price: number;      // number in data, "₹" is added in the UI
  quantity: string;   // pack size, e.g. "Pack of 3"
  image: string;
};
```

`product.categoryId` points to `category.id`. That is why the screen uses `find` for the one category and `filter` for its many products.

## Folder tree

```text
src/
  app/
    _layout.tsx            Root Stack
    (tabs)/
      _layout.tsx          Native tabs: Home + Explore
      index.tsx            Home
      explore.tsx          Explore
    category/
      [id].tsx             Category screen: filtered ProductCards
  components/
    CategoryCard.tsx
    ProductCard.tsx
  constants/
    colors.ts
  data/
    categories.ts          6 categories
    products.ts            17 products
```

## Test scenarios

| # | Steps | Expected result |
|---|---|---|
| 1 | Open each category | Only that category's products are shown, with the right count |
| 2 | Check product cards | Image, name (max 2 lines), pack size, ₹ price and ADD are all visible |
| 3 | Tap **ADD** on different products | Each alert names the product that was tapped |
| 4 | Open `/category/999` | "Category not found" still works |
| 5 | Search, grid, tabs, back | A1 to A3 features still work |

## Milestone history

| Tag | What was added |
|---|---|
| `assignment-1` | Static Home: SafeAreaView, header with a flexDirection row, search TextInput, ScrollView, "Shop by Category" section, StyleSheet |
| `assignment-2` | Controlled search (`useState`, clear button, "Searching for" preview), `Category` type and data, reusable `CategoryCard`, `map` grid with `flexWrap`, Alert on tap |
| `assignment-3` | Root Stack + `(tabs)` layout, dynamic `category/[id]` route, `router.push`, `useLocalSearchParams`, `find`, `?.` / `??` title, "Category not found" |
| `assignment-4` | `Product` type and 17 products, reusable `ProductCard` with a typed `onAdd`, `filter` by `categoryId`, product-specific ADD alert |
