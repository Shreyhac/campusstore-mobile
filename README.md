# CampusStore 🎒

A mobile app for browsing campus essentials (stationery, snacks, bottles and tiffins, hostel-room gear, study tech and sports items), built with **Expo + React Native + TypeScript + Expo Router**.

It is a **browsing app only**: there is no login, backend, cart or checkout. All data is local.

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with **Expo Go**, or press `a` for an Android emulator, `i` for an iOS simulator, or `w` for web.

## What's new in assignment-2

- **Controlled search**: `searchQuery` lives in `useState`. The `TextInput` uses `value` and `onChangeText`.
- A **Clear** button appears only when the input is not empty.
- When `searchQuery.trim()` is not empty, a **"Searching for: …"** preview is shown. Data is *not* filtered yet.
- **`src/data/categories.ts`** exports the `Category` type and 6 campus categories.
- **`src/components/CategoryCard.tsx`** is a reusable, accessible `Pressable` card. It takes `category` and `onPress` props, shows a remote image, and falls back to a letter placeholder if the image fails.
- Home renders the grid with `categories.map(...)` and `key={category.id}`, two per row using `flexWrap`.
- Tapping a card shows an **Alert** with that category's name (no navigation yet).

## TypeScript model

```ts
// src/data/categories.ts
export type Category = {
  id: string;
  name: string;
  image: string;
};
```

## Folder tree

```text
src/
  app/
    _layout.tsx          Native tab navigator (Home + Explore)
    index.tsx            Home: header, controlled search, category grid
    explore.tsx          Explore screen
  components/
    CategoryCard.tsx     Reusable category card
  constants/
    colors.ts
  data/
    categories.ts        Category type + 6 categories
```

## Test scenarios

| # | Steps | Expected result |
|---|---|---|
| 1 | Type `  pens  ` in search | Clear button appears and "Searching for: pens" is shown (trimmed) |
| 2 | Type only spaces | No preview is shown |
| 3 | Tap **Clear** | Input empties, and the preview and Clear button disappear |
| 4 | Tap each category card | An Alert shows that category's name |
| 5 | Check the A1 layout | Header, location row and section text are unchanged |

## Milestone history

| Tag | What was added |
|---|---|
| `assignment-1` | Static Home: SafeAreaView, header with a flexDirection row, search TextInput, ScrollView, "Shop by Category" section, StyleSheet |
| `assignment-2` | Controlled search (`useState`, clear button, "Searching for" preview), `Category` type and data, reusable `CategoryCard`, `map` grid with `flexWrap`, Alert on tap |
