# CampusStore 🎒

A mobile app for browsing campus essentials (stationery, snacks, bottles and tiffins, hostel-room gear, study tech and sports items), built with **Expo + React Native + TypeScript + Expo Router**.

It is a **browsing app only**: there is no login, cart or checkout.

> **Status:** Home loads its categories live from Supabase (PostgreSQL). Products still come from a local array until A10.

## Run it

```bash
npm install
cp .env.example .env   # then fill in the two values, see below
npx expo start
```

Fill in `.env` from your own Supabase project (after [setting up the database](#set-up-the-database)):

| Variable | Value |
|---|---|
| `EXPO_PUBLIC_SUPABASE_URL` | Project URL, like `https://<project-ref>.supabase.co` |
| `EXPO_PUBLIC_SUPABASE_KEY` | The **publishable** key. Never the secret/service-role key |

`EXPO_PUBLIC_` values are built into the app, so they are not secret. `.env` is ignored by Git. After changing it, restart with `npx expo start -c`.

Scan the QR code with **Expo Go** (Android/iOS), or press `a` for an Android emulator, `i` for an iOS simulator, or `w` for web.

| Command | What it does |
|---|---|
| `npx expo start` | Start the dev server |
| `npx tsc --noEmit` | Typecheck |
| `npx expo lint` | Lint |

## Screenshots

| Home | Search preview | Category products |
|---|---|---|
| ![Home](docs/screenshots/01-home.png) | ![Search](docs/screenshots/02-search-preview.png) | ![Products](docs/screenshots/03-category-products.png) |

| ADD alert | Empty category | Invalid category |
|---|---|---|
| ![ADD](docs/screenshots/04-add-alert.png) | ![Empty](docs/screenshots/06-empty-category.png) | ![Invalid](docs/screenshots/07-invalid-category.png) |

(The grey gear button in the corner belongs to Expo Go's developer tools, not the app.)

## Navigation flow

```text
Root Stack  (src/app/_layout.tsx)
├── (tabs)  – native tab bar, no Stack header   (src/app/(tabs)/_layout.tsx)
│   ├── Home     (index.tsx)    ── tap a category card ──┐
│   └── Explore  (explore.tsx)  ── "empty" / "invalid" ──┤
│                                                        ▼
└── category/[id]  – ONE dynamic screen for every category, pushed on top of the tabs
        ├── valid id with products  → 2-column FlatList of ProductCards
        ├── valid id, 0 products    → ListEmptyComponent ("Nothing here yet")
        └── unknown id (e.g. 999)   → separate "Category not found" view
```

- Home calls `router.push({ pathname: '/category/[id]', params: { id: category.id } })`.
- The category screen reads the id with `useLocalSearchParams<{ id: string }>()`.
- The header title is `category?.name ?? 'Category'`.
- The header back arrow (or Android Back) returns to the previous tab.

## Folder tree

```text
src/
  app/
    _layout.tsx            Root Stack
    (tabs)/
      _layout.tsx          NativeTabs: Home + Explore
      index.tsx            Home: header, controlled search, category grid
      explore.tsx          About the app + shortcuts to the special states
    category/
      [id].tsx             Dynamic category screen (FlatList + empty/invalid states)
  components/
    CategoryCard.tsx       Reusable category card (category + onPress props)
    ProductCard.tsx        Reusable product card (product + onAdd props)
  constants/
    colors.ts              Shared colour palette
  data/
    categories.ts          Temporary: titles for the category screen, removed in A10
    products.ts            Temporary: 17 local products, removed in A10
  types/
    category.ts            Category type
utils/
  supabase.ts              Supabase client, or null if .env is missing
database/
  schema.sql               Tables, constraints and RLS (A6)
  schema_checks.sql        Controlled tests for the constraints (A6)
  seed.sql                 Categories and products (A7)
  queries.sql              Stock-listing queries and one targeted update (A7)
  permissions.sql          Read-only grants and policies (A8)
postman/                   Data API requests, without keys (A8)
docs/evidence/             Test results for each backend milestone
docs/screenshots/          Screenshots used in this README
```

## TypeScript models

```ts
// src/types/category.ts
export type Category = {
  id: string;         // a number in the database, converted to a string
  name: string;
  image: string;
};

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

**Relationship:** `product.categoryId → category.id`. The category screen uses
`categories.find(item => item.id === id)` to get **one** category, and
`products.filter(product => product.categoryId === id)` to get **all** of its products.

## Live categories (A9)

```text
Home mounts → useEffect (runs once) → supabase.from('category').select('id, name, image')
                                              │
        loading ── error ── empty catalogue ── grid of CategoryCards
```

- **One state at a time:** Home shows a spinner while loading, then the grid, an error message, or "No categories yet". An error never looks like an empty shop, and the app never falls back to local categories.
- **Ids:** the database id is a number and route params are strings, so Home converts it with `String(row.id)`.
- **Cleanup:** the effect sets `active = false` when Home unmounts, so a late response cannot update a screen that is gone.
- **Missing `.env`:** `utils/supabase.ts` exports `null` and Home shows what to do, instead of crashing.

**Known limitation until A10:** the category screen still uses the local arrays in `src/data`. Their ids (4 to 10) match the ids generated in our Supabase project, so another project with different ids would show "Category not found". It also lists only the 17 original products, not all 23 in the database.

## Backend (Supabase)

Supabase is the hosted platform; PostgreSQL is the database inside it.

### Schema

```mermaid
erDiagram
    CATEGORY ||--o{ PRODUCTS : contains
    CATEGORY {
        bigint id PK
        text name "unique"
        text image
        timestamptz created_at
    }
    PRODUCTS {
        bigint id PK
        text name
        text image
        text quantity "pack size"
        numeric price "0 or more"
        bigint category_id FK
        boolean is_available
        timestamptz created_at
    }
```

**One-to-many:** one category has many products, and each product belongs to exactly one category. The link is stored on the "many" side, in `products.category_id`.

| Rule | What it prevents |
|---|---|
| Primary key, generated `id` | Two rows with the same id |
| `not null` | A product without a name, image, price, pack size or category |
| `unique (name)` on category | Two "Stationery" categories |
| `check (price >= 0)` | Negative prices |
| Foreign key `category_id` | Products in a category that does not exist |
| `on delete restrict` | Deleting a category that still has products |

### Set up the database

Use your own Supabase development project, and run these in the SQL Editor in this order:

1. `database/schema.sql`: once, creates the tables with Row Level Security on.
2. `database/schema_checks.sql`: one statement at a time, proves the constraints work. It cleans up after itself.
3. `database/seed.sql`: adds 7 categories and 22 products. Running it again adds no duplicates.
4. Add one product by hand (see below).
5. `database/queries.sql`: one query at a time.
6. `database/permissions.sql`: step by step, makes the catalogue read-only for app users.

The database password and the secret/service-role key are never stored in this repository.

### Seed data

| Category | Products |
|---|---|
| Stationery | 3 (odd) |
| Snacks & Drinks | 4 |
| Bottles & Tiffins | 3 (odd) |
| Hostel Room | 4 |
| Study Tech | 3 from SQL + 1 by hand = 4 |
| Sports Corner | 5 (odd) |
| Lab Supplies | 0 (kept empty to test the empty state) |

Generated ids are not predictable: a rejected or deleted insert still uses up an id. So `seed.sql` finds each category's id by its **name**.

**Added by hand** in Table Editor → products → Insert row (it is not in `seed.sql`, so it cannot be inserted twice). Leave `id`, `is_available` and `created_at` at their defaults:

| Column | Value |
|---|---|
| name | `Magnetic Power Bank` |
| image | `https://cdn.dummyjson.com/product-images/mobile-accessories/apple-magsafe-battery-pack/thumbnail.webp` |
| quantity | `1 power bank` |
| price | `1199` |
| category_id | the id of Study Tech |

**Temporary image:** Wireless Charging Pad is seeded with a placeholder. Query 7b in `queries.sql` replaces it with a real photo, changing only that row.

### Security model

The catalogue is public to read, and nobody can change it from the app. Three separate layers decide what a request can do:

| Layer | Question it answers | CampusStore setting |
|---|---|---|
| **Data API exposure** | Can the table be reached over HTTPS at all? | `category` and `products` are exposed |
| **Privileges** (`grant`) | Which operations may this role use? | `anon` and `authenticated`: `select` only |
| **Row policies** (RLS) | Which rows may this role see? | All categories; products where `is_available = true` |

A request must pass all three. A guest price change is stopped by the second layer. A hidden product is filtered out by the third, so the request still succeeds but the row is missing.

**Keys**

- The **publishable key** is safe in a mobile app. It only identifies the project, and requests made with it run as `anon`, limited by the grants and policies above.
- The **secret/service-role key** bypasses RLS, and the **database password** gives direct access to the database. Anything bundled in an app can be extracted, so neither may ever be in the client.
- The SQL Editor runs as a privileged role, so a query working there does not prove that the app can read. That is why the API is tested in Postman with the publishable key.

### Test the API in Postman

1. In Supabase, open the Data API settings and make sure the API is enabled and `category` and `products` are exposed.
2. In Postman, import `postman/campusstore.postman_collection.json`.
3. Create an environment with `SUPABASE_URL` (like `https://<project-ref>.supabase.co`, no slash at the end) and `SUPABASE_PUBLISHABLE_KEY`, and select it.
4. Run requests 1 to 7 in order. The key is sent in the `apikey` header.

The collection contains no URL or key. Do not export or commit the environment.

### Test evidence

- [Assignment 6](docs/evidence/assignment-6.md)
- [Assignment 7](docs/evidence/assignment-7.md)
- [Assignment 8](docs/evidence/assignment-8.md)
- [Assignment 9](docs/evidence/assignment-9.md)

## Test scenarios

| # | Steps | Expected result | Result |
|---|---|---|---|
| 1 | Open the app | Home shows header, tagline, location row, search bar, "Shop by Category" and the grid | ✅ |
| 2 | Type `  pens  ` in search | "Clear" button appears and "Searching for: pens" shows (trimmed). Nothing is filtered | ✅ |
| 3 | Tap **Clear** | Input is empty, and the preview and Clear button disappear | ✅ |
| 4 | Tap each category card | Opens `/category/<id>` with the right title and only that category's products | ✅ |
| 5 | Check product cards | 2 per row: image, name (max 2 lines), pack size, ₹ price, ADD | ✅ |
| 6 | Tap **ADD** on a product | Alert "Cart coming soon" naming **that** product. No cart state changes | ✅ |
| 7 | Explore → "Open an empty category" | Lab Supplies opens with "0 items" header and the "Nothing here yet" message | ✅ |
| 8 | Explore → "Open an invalid category" (`/category/999`) | A different "Category not found" screen, no crash | ✅ |
| 9 | Press the header back arrow / Android Back / "Go back" | Returns to the previous tab screen | ✅ |
| 10 | Switch between the Home and Explore tabs | Tabs stay visible on tab screens and are hidden on the category screen (root Stack) | ✅ |
| 11 | An image URL fails to load (e.g. no internet) | Card shows a placeholder instead of a broken image | ✅ (optional polish; seen when an image host refused a request) |

Tested on an Android emulator (Pixel 9, Android 15) with Expo Go, SDK 58.

## Milestone summary

| Tag | What was added |
|---|---|
| `assignment-1` | Static Home: SafeAreaView, header with a flexDirection row, search TextInput, ScrollView, "Shop by Category" section, StyleSheet |
| `assignment-2` | Controlled search (`useState`, clear button, "Searching for" preview), `Category` type and data, reusable `CategoryCard`, `map` grid with `flexWrap`, Alert on tap |
| `assignment-3` | Root Stack + `(tabs)` layout, dynamic `category/[id]` route, `router.push`, `useLocalSearchParams`, `find`, `?.` / `??` title, "Category not found" |
| `assignment-4` | `Product` type and 17 products, reusable `ProductCard` with a typed `onAdd`, `filter` by `categoryId`, product-specific ADD alert |
| `assignment-5` | Two-column `FlatList` (`keyExtractor`, `numColumns`, `columnWrapperStyle`, `ListHeaderComponent`, `ListEmptyComponent`), separate empty and invalid views, safe-area edges, README |
| `assignment-6` | Supabase schema: `category` and `products` with constraints, foreign key and RLS, plus constraint tests |
| `assignment-7` | Seed data (7 categories, 23 products) and SQL queries: filter, search, sort, join, count, targeted update |
| `assignment-8` | Read-only Data API: grants, RLS policies, Postman collection with a denied-write test |
| `assignment-9` | Supabase SDK and `.env`, live categories on Home with loading, error and empty states |

Comments in the code are tagged `A1`–`A5` to show which milestone each part belongs to.

## Image credits

- Most product photos come from the [DummyJSON](https://dummyjson.com) product image CDN.
- Stationery photos come from Flickr under Creative Commons licences:
  - "spiral notebook" by theilr (CC BY-SA 2.0)
  - "Ballpoint pens" by stacyinbody (CC BY 2.0)
  - "Colored pencils" by Rene Mensen (CC BY 2.0)
