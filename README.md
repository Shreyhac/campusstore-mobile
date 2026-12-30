# CampusStore 🎒

A mobile app for browsing campus essentials (stationery, snacks, bottles and tiffins, hostel-room gear, study tech and sports items), built with **Expo + React Native + TypeScript + Expo Router**.

Students can browse, add products to a **shared cart** and change it on the cart screen. They can also create an account, sign in with Supabase Auth, see their profile and log out. They stay signed in after closing the app. Browsing needs no account. There is no checkout.

All categories and products load live from **Supabase (PostgreSQL)**, so the shop can change its catalogue without a new version of the app.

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

| Shared cart | Empty category | Invalid category |
|---|---|---|
| ![Cart](docs/evidence/a15-3-cart.png) | ![Empty](docs/screenshots/06-empty-category.png) | ![Invalid](docs/screenshots/07-invalid-category.png) |

## Navigation flow

```text
Root Stack  (src/app/_layout.tsx)
├── (tabs)  – native tab bar, no Stack header   (src/app/(tabs)/_layout.tsx)
│   ├── Home     (index.tsx)    ── tap a category card ──┐      Account button ──► profile
│   └── Explore  (explore.tsx)  ── "invalid" link ───────┤
│                                                        ▼
├── category/[id]  – ONE dynamic screen for every category, pushed on top of the tabs
│       ├── loading, or an error    → spinner, or "Could not load this category" with Retry
│       ├── valid id with products  → 2-column FlatList of ProductCards
│       ├── valid id, 0 products    → ListEmptyComponent ("Nothing here yet")
│       └── unknown id (e.g. 999)   → separate "Category not found" view
├── cart           – opened from the cart bar
├── profile        – signed-in students only. Guests are sent to signup
└── signup         – sign up or sign in. After a real sign in: profile
```

- Home calls `router.navigate({ pathname: '/category/[id]', params: { id: category.id } })`. Unlike `push`, a quick double tap does not open the screen twice.
- The cart bar on Home and the category screens opens `/cart`.
- The Account button on Home opens `/profile`. Without a session it is replaced by `/signup`, and after a real sign in `/signup` is replaced by `/profile`. So Back always goes to Home.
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
      explore.tsx          About the app + a shortcut to the not-found state
    cart.tsx               Cart screen: list, total, Clear Cart, empty view
    signup.tsx             Account form: sign up and sign in
    profile.tsx            Profile of the signed-in student, with loading and error views and Log Out
    category/
      [id].tsx             Dynamic category screen: loads one category and its products
  components/
    CartRow.tsx            One product in the cart, with line total and Remove
    CategoryCard.tsx       Reusable category card (category + onPress props)
    FloatingCartBar.tsx    Item count, total and View Cart. Hidden when the cart is empty
    FormField.tsx          Label, input and error text
    ProductCard.tsx        Reusable product card: ADD, or the quantity selector
    QuantitySelector.tsx   Minus / count / plus, used by ProductCard and CartRow
    RetryButton.tsx        Retry under a loading error
  constants/
    colors.ts              Shared colour palette
  context/
    CartContext.tsx        CartProvider and useCart: the one shared cart
  types/
    cart.ts                CartItem type
    category.ts            Category type
    product.ts             Product type
utils/
  supabase.ts              Two clients: catalogue (guest) and accounts. null if .env is missing
  validateAccount.ts       Checks for the account form
  submitAccount.ts         Sends the form to Supabase Auth and returns a simple result
  loadProfile.ts           Checks the session, then asks the server who the user is
  signOut.ts               Logs out this phone and says how it ended
  profileFromUser.ts       Name, email, initials and date for the profile, with fallbacks
  formatPrice.ts           Prices (₹60, ₹12.50) and totals (₹130.00)
database/
  schema.sql               Tables, constraints and RLS (A6)
  schema_checks.sql        Controlled tests for the constraints (A6)
  seed.sql                 Categories and products (A7)
  queries.sql              Stock-listing queries and one targeted update (A7)
  permissions.sql          Read-only grants and policies (A8)
postman/                   Data API requests, without keys (A8)
docs/evidence/             Test results for each milestone since A6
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

// src/types/product.ts
export type Product = {
  id: string;
  name: string;
  image: string;
  category_id: string; // the id of its category
  quantity: string;    // pack size, e.g. "Pack of 3"
  price: number;       // number in data, "₹" is added in the UI
};
```

**Relationship:** `product.category_id → category.id`, the same foreign key as in the database.

## Architecture

```mermaid
flowchart LR
    subgraph App
        Screens["Home, category"] -->|load| C1["catalogue client: always a guest"]
        Account["signup, profile"] -->|sign up, sign in, log out| C2["supabase client: session"]
        C2 <-->|saves the session| AS[("AsyncStorage")]
        Cart["CartProvider: cart in memory"] <-->|useCart| Screens
        Cart <-->|useCart| CartScreen["cart"]
        C2 -->|signed out or other user: empty the cart| Cart
    end
    C1 -->|publishable key| API["Data API: grants + RLS, read only"] --> DB[("PostgreSQL")]
    C2 -->|publishable key| Auth["Supabase Auth"]
```

**Two clients (A20):** the accounts client holds back every request while it renews an old session. With a slow login service, Home then showed only a spinner. The catalogue is public, so it has its own client that does not know the session. Signed-in students read the same catalogue as guests.

There is no local copy of the catalogue. If a request fails, the app shows an error, never old or made-up products.

## Live categories (A9)

```text
Home mounts → useEffect (once, or again after Retry) → catalogue.from('category').select('id, name, image')
                                              │
        loading ── error + Retry ── empty catalogue ── grid of CategoryCards
```

- **One state at a time:** Home shows a spinner while loading, then the grid, an error message, or "No categories yet". An error never looks like an empty shop, and the app never falls back to local categories.
- **Ids:** the database id is a number and route params are strings, so Home converts it with `String(row.id)`.
- **Cleanup:** the effect sets `active = false` when Home unmounts, so a late response cannot update a screen that is gone.
- **Retry (A20):** the error has a Retry button. It raises an `attempt` number that the effect depends on, so the effect runs again. The category screen does the same.
- **Missing `.env`:** `utils/supabase.ts` exports `null` and Home shows what to do, instead of crashing.

## Live products (A10)

```text
route id changes → useEffect([id]) → Promise.all([ one category (maybeSingle), its products (eq) ])
                                              │
     loading ── error + Retry ── not found ── empty category ── 2-column grid
```

- **Filtering on the server:** `.eq('category_id', id)` makes the database return only this category's products. `maybeSingle()` returns one category, or `null` if the id does not exist.
- **`Promise.all`:** the two queries do not depend on each other, so they run at the same time.
- **No stale data:** each result remembers its category id. A result for a different id counts as "still loading", and the cleanup function ignores slow, old responses.
- **Types:** ids become strings and `price` becomes a number when the rows are read.
- **Lost connection:** a request gives up after 10 seconds, and each request uses a new connection. So a screen never loads forever, and the app works again as soon as the internet is back.
- **Odd number of products:** an empty layout cell keeps the last card at normal width. It is not a product and is not counted in the header.
- **Updates:** a category is loaded each time it is opened. There is no live refresh while it stays open.

## Shared cart (A11)

```text
CartProvider (one, around the root Stack)
   cartItems: [{ product, count }, ...]
        │ useCart()
        ├── ProductCard        → addToCart(product), decrementQuantity(id), getProductCount(id)
        ├── FloatingCartBar    → totalItems, totalAmount
        └── cart               → cartItems, totals, removeFromCart(id), clearCart()
```

- **One cart for the whole app:** the provider is above every screen, so opening another category does not reset the cart. A provider inside the category screen would start again each time.
- **Matched by id:** adding the same product again raises its `count`. Two products with the same name but different ids get separate rows.
- **No changes to old state:** `addToCart` builds a new array and a new row. It uses `setCartItems((current) => ...)`, so quick taps always start from the newest cart.
- **Quantity and count are different:** `product.quantity` is the pack size ("200 pages"). `count` is how many the student picked.
- **In memory only:** the cart lives in `useState`, which exists only while the app is running. Closing the app empties it. Saving the cart is not part of this stage, and cart actions never write to Supabase.

**State:** `cartItems: { product: Product; count: number }[]` is the only stored state. Each product id appears once, and `count` is always at least 1.

| Action or value | What it does |
|---|---|
| `addToCart(product)` | New product: adds a row with count 1. Already in the cart: count + 1, with the newest product details |
| `decrementQuantity(id)` | Count − 1, and the row is removed at 0. Unknown id: no change |
| `removeFromCart(id)` | Removes the row, whatever its count is. Unknown id: no change |
| `clearCart()` | Removes all rows |
| `getProductCount(id)` | The count, or 0 if the product is not in the cart |
| `totalItems` | Sum of all counts (derived) |
| `totalAmount` | Sum of price × count (derived) |

### Quantity selector (A12)

- **ADD or − count +:** `ProductCard` shows ADD when `getProductCount(id)` is 0, and the selector otherwise. The count comes straight from the cart, so the card has no count state that could disagree with it.
- **Down to zero:** `decrementQuantity` lowers the count with `map`, then `filter` removes the row at 0. An unknown id changes nothing.
- **Layout:** the buttons sit below the price at full card width, so they are easy to tap on a small phone. ADD and the selector are the same size, so the card does not jump.

### Cart bar and totals (A13)

- **Totals are derived:** `totalItems` and `totalAmount` are worked out from `cartItems` with `reduce`. A second `useState` for the total could be forgotten in one update and then show a wrong price.
- **Items, not rows:** two notebooks are one cart row but two items.
- **Never covers content:** the bar sits below the list instead of on top of it, so the last product, the last category and the tabs stay reachable.

### Cart screen (A14)

- **One row per product:** a `FlatList` over `cartItems`, with the product id as key. Each row shows the image, name, pack size, unit price, count and line total.
- **Same actions everywhere:** the rows use the same `QuantitySelector` as the product cards. `removeFromCart` and `clearCart` live in the provider, so the catalogue, the bar and the cart always agree.
- **Clear Cart asks first,** with Cancel and Clear.
- **Empty cart:** the empty view replaces the list and the footer, so no old total stays behind. Start Shopping goes to Home.
- **Double taps (A15):** when a row disappears, the next one moves up under the finger. Remove and minus are ignored for half a second after that, so a double tap cannot remove two products.

## Account form (A16)

- **One screen, two modes:** sign up asks for name, email, password and confirmation. Sign in asks for email and password only.
- **Checks:** `validateAccount(mode, values)` returns one message per wrong field. The name and email are trimmed. Passwords are never changed, because a space can be part of a password.
- **Switching modes** clears the passwords and errors, and keeps the email.
- **Keyboard:** `KeyboardAvoidingView` and a `ScrollView` keep the button reachable on a small phone.
- **A valid form is not a login.** Only an answer from the server can sign someone in (next section).

## Sign up and sign in (A17)

```mermaid
stateDiagram-v2
    [*] --> Guest: no saved session
    [*] --> SignedIn: saved session, confirmed by the server
    Guest --> Guest: wrong password, offline, or email not confirmed
    Guest --> SignedIn: sign up or sign in returns a session
    SignedIn --> Guest: Log Out, or the session has ended
    note right of Guest: can browse and use the cart
    note right of SignedIn: also sees the profile
```

`submitAccount(mode, values)` calls `supabase.auth.signUp` or `signInWithPassword` and returns one of three results:

| Result | When | What the screen does |
|---|---|---|
| `signedIn` | The answer has a **session** | Clears the passwords, replaces the form with `/profile` |
| `noSession` | A user was created, but the email must be confirmed first | Clears the passwords and says "You are not signed in yet" |
| `error` | Wrong password, email already used, offline, no answer in 10 seconds, missing `.env` | Shows one short message and stays on the form |

- **A user is not a session.** The user says who the account belongs to. The session proves that this phone is signed in now.
- **Passwords** go only to Supabase Auth, which stores a hash. They are not in our tables and not logged. The full name is saved as `full_name` in the user metadata.
- **One request at a time:** the button, fields and mode switch are locked while sending. A ref also blocks a second tap that comes before the screen is redrawn.
- **Leaving while waiting** never pulls the user to another screen.
- **Email confirmation** is turned off only in the classroom Supabase project (Authentication → Sign In / Providers → User Signups → Confirm email), so that test accounts can sign in at once. Keep it on in a real app.

## Profile (A18)

`loadProfile()` works in two steps. `getSession` looks for a session on the phone. If there is one, `getUser` asks the server who it belongs to, because the copy on the phone could be old or changed.

| Result | Meaning | What the screen shows |
|---|---|---|
| (none yet) | Still checking | A spinner and no personal details |
| `ready` | The server confirmed the user | Initials, full name, email, member since, Go to Home |
| `guest` | No session | The account form instead |
| `expired` | The server does not accept the session | "Please sign in again", Sign In |
| `offline` | No answer within 12 seconds | "Could not connect", Retry |
| `failed` | The server has a problem | "Could not load your profile", Retry |
| `notConfigured` | `.env` is missing | "Accounts are not set up", Go to Home |

- **Old details never stay on screen:** Retry removes the old result before it checks again.
- **Fallbacks:** without a name it shows "CampusStore student", and without a date "Not available".
- **Safe to show, not safe to trust:** users can change their own `user_metadata`, so the name is only for display. It must never decide what someone may do.
- **The screen check is only for convenience.** It hides a page. The data itself is protected by the RLS policies in the database.

## Staying signed in and logging out (A19)

- **Staying signed in:** the Supabase client saves its own session with AsyncStorage (`persistSession`). The app never saves a password, a token or an "is logged in" value itself. After a restart the profile still asks the server who the user is.
- **Renewing:** a session is renewed about every hour. The root layout listens to `AppState`, and renews only while the app is on the screen.
- **Log Out** uses the `local` scope, so only this phone is signed out. The button is locked while it works.
- **Checking again:** the profile uses `useFocusEffect`. It checks the session every time it comes to the front, and forgets the details when it is left.

| Logout ends with | What happened | What the student sees |
|---|---|---|
| `signedOut` | Phone and server both know | The account form |
| `signedOutHere` | Removed from the phone, but the server could not be reached | The account form with a message that says so |
| `failed` | The session is still on the phone | An error on the profile. Nothing claims to be logged out |

### Session and cart are different

| | Session | Cart |
|---|---|---|
| Where | AsyncStorage on the phone | Memory only (React state) |
| After closing the app | Still there | Empty |
| After logging out | Removed | Emptied |
| When another account signs in | Replaced | Emptied |
| When a guest signs in | Created | Kept |

`CartProvider` listens to the auth changes, so the cart is also emptied when a session ends by itself or when someone signs in without logging out first.

**Not enough for a real shop:** AsyncStorage is not encrypted, so someone with full access to the phone could read the session. A production app should keep it in encrypted storage (for example with a key in `expo-secure-store`), keep email confirmation on, and add limits against password guessing.

**Known limitations**

- Product photos come from other websites (DummyJSON and Flickr). If one is removed or blocked, the card shows "No image".
- If a price changes in the database, a product already in the cart keeps its old price until it is added again from its category.
- React Native's `Alert` does not work in the web version, so Clear Cart only works on Android and iOS.
- The cart is not saved, so closing the app empties it.
- After a logout without internet, the server learns nothing. The old session is gone from the phone, but stays valid on the server until it ends there.
- There is no checkout, order or payment, and the search on Home does not filter yet.
- Not tested on iOS, or in a full session with a screen reader turned on.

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
7. For classroom testing only: turn off Confirm email (Authentication → Sign In / Providers → User Signups). With it on, sign up asks the student to confirm the email first.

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
- [Assignment 10](docs/evidence/assignment-10.md)
- [Assignment 11](docs/evidence/assignment-11.md)
- [Assignment 12](docs/evidence/assignment-12.md)
- [Assignment 13](docs/evidence/assignment-13.md)
- [Assignment 14](docs/evidence/assignment-14.md)
- [Assignment 15](docs/evidence/assignment-15.md): regression matrix
- [Assignment 16](docs/evidence/assignment-16.md)
- [Assignment 17](docs/evidence/assignment-17.md)
- [Assignment 18](docs/evidence/assignment-18.md)
- [Assignment 19](docs/evidence/assignment-19.md)
- [Assignment 20](docs/evidence/assignment-20.md): complete flow, permissions for both roles, fresh setup

## Test scenarios

| # | Steps | Expected result | Result |
|---|---|---|---|
| 1 | Open the app | Home shows header, tagline, location row, search bar, "Shop by Category" and the grid | ✅ |
| 2 | Type `  pens  ` in search | "Clear" button appears and "Searching for: pens" shows (trimmed). Nothing is filtered | ✅ |
| 3 | Tap **Clear** | Input is empty, and the preview and Clear button disappear | ✅ |
| 4 | Tap each category card | Opens `/category/<id>` with the right title and only that category's products | ✅ |
| 5 | Check product cards | 2 per row: image, name (max 2 lines), pack size, ₹ price, ADD | ✅ |
| 6 | Tap **ADD** on a product | ADD becomes − 1 +. Minus at 1 brings ADD back. The count stays after opening other categories | ✅ |
| 7 | Home → Lab Supplies (a category with no products) | It opens with "0 items" header and the "Nothing here yet" message | ✅ |
| 8 | Explore → "Open an invalid category" (`/category/999`) | A different "Category not found" screen, no crash | ✅ |
| 9 | Press the header back arrow / Android Back / "Go back" | Returns to the previous tab screen | ✅ |
| 10 | Switch between the Home and Explore tabs | Tabs stay visible on tab screens and are hidden on the category screen (root Stack) | ✅ |
| 11 | An image URL fails to load (e.g. no internet) | Card shows a placeholder instead of a broken image | ✅ (optional polish; seen when an image host refused a request) |
| 12 | Turn off the internet and open a category | "Could not load this category" with advice, different from an empty category | ✅ |
| 13 | Add a product or change a price in Supabase, then reopen the category | The change shows without editing the app | ✅ |
| 14 | Add products, then remove them all | The bar shows items and total on Home and category screens, and disappears at zero | ✅ |
| 15 | Open the cart, change counts, remove a product, clear the cart | Totals follow every change. Clear asks first. The empty view shows Start Shopping | ✅ |
| 16 | Start offline, reconnect, tap **Retry** on Home and on a category | The grid loads, and the cart is kept | ✅ |
| 17 | Remove `.env` and restart with `npx expo start -c` | Each screen says what to set up, no crash | ✅ |
| 18 | Sign in with a wrong password | "Wrong email or password.", still a guest | ✅ |
| 19 | Sign up while Confirm email is on | "You are not signed in yet", no profile | ✅ (with a stand-in server) |
| 20 | Fill the cart as a guest, then sign in | Profile opens, cart is kept | ✅ |
| 21 | Close and reopen the app | Still signed in, cart is empty | ✅ |
| 22 | Log out, then sign in as another student | Empty cart, only the second student's details | ✅ |
| 23 | Write to the catalogue as a guest and as a signed-in student | Both refused (`42501`), reading works | ✅ |
| 24 | Reopen with an old session while the login service does not answer | The catalogue still loads | ✅ (with a stand-in server) |

Tested on an Android emulator (Pixel 9, Android 15) with Expo Go, SDK 58.

## Final demo (60 to 90 seconds)

1. As a guest, open two categories, add products and change a count in the cart.
2. Tap Account, sign in with a wrong password, then with the right one.
3. On the profile, go to Home: the cart is still there.
4. Close and reopen the app: still signed in.
5. Log out: the cart is empty, and Back does not show the profile.
6. Airplane mode, open a category, reconnect, Retry.

Use a made-up account, and do not show the password, `.env` or the Supabase keys.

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
| `assignment-10` | Live products with server-side filtering, local data removed, separate loading, error, empty and not-found states, equal-width odd grid |
| `assignment-11` | Shared cart with Context: `CartItem`, `CartProvider`, `useCart`, a real ADD action |
| `assignment-12` | Quantity selector on the product card: minus, count and plus, with the row removed at zero |
| `assignment-13` | Floating cart bar with derived totals, `/cart` route, double taps no longer open a screen twice |
| `assignment-14` | Cart screen: `FlatList` rows with line totals, remove, clear with confirmation, empty view |
| `assignment-15` | Regression matrix, double-tap and changed-price fixes, larger buttons, headings for screen readers, cart documentation |
| `assignment-16` | Account form with sign-up and sign-in modes, validation, masked passwords, keyboard handling |
| `assignment-17` | Supabase Auth: sign up with the full name, sign in, session check, one request at a time, short error messages |
| `assignment-18` | Protected profile: session check, server-confirmed user, safe fallbacks, separate error views with Retry or Sign In |
| `assignment-19` | Saved session with AsyncStorage, renewal only while the app is open, Log Out, cart emptied between accounts |
| `assignment-20` | Separate guest client for the catalogue, Retry on Home and category errors, permissions checked for both roles, fresh-setup test, state diagram |

Comments in the code are tagged with the milestone number (`A1`, `A2`, ...) to show which milestone each part belongs to.

## Image credits

- Most product photos come from the [DummyJSON](https://dummyjson.com) product image CDN.
- Stationery photos come from Flickr under Creative Commons licences:
  - "spiral notebook" by theilr (CC BY-SA 2.0)
  - "Ballpoint pens" by stacyinbody (CC BY 2.0)
  - "Colored pencils" by Rene Mensen (CC BY 2.0)
