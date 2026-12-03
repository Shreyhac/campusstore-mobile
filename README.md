# CampusStore 🎒

A mobile app for browsing campus essentials (stationery, snacks, bottles and tiffins, hostel-room gear, study tech and sports items), built with **Expo + React Native + TypeScript + Expo Router**.

It is a **browsing app only**: there is no login, backend, cart or checkout. All data is local.

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with **Expo Go**, or press `a` for an Android emulator, `i` for an iOS simulator, or `w` for web.

## What's new in assignment-3

- The **root layout is now a Stack** (`src/app/_layout.tsx`). The Home and Explore tabs moved into **`src/app/(tabs)/`**, with the same native tab navigator in `(tabs)/_layout.tsx`.
- New **dynamic route `src/app/category/[id].tsx`**: one screen for every category.
- Home now calls `router.push({ pathname: '/category/[id]', params: { id: category.id } })` instead of showing an Alert.
- The category screen reads the id with `useLocalSearchParams<{ id: string }>()` and finds the category with `categories.find(item => item.id === id)`.
- The header title is `category?.name ?? 'Category'`, and the screen shows a "Products coming next" placeholder.
- An unknown id such as `/category/999` shows **"Category not found"** and a Go back button, without crashing.
- Explore has a shortcut button to open `/category/999` for the demo.

## Navigation flow

```text
Root Stack  (src/app/_layout.tsx)
├── (tabs)  – native tab bar   (src/app/(tabs)/_layout.tsx)
│   ├── Home     (index.tsx)    ── tap a category ──┐
│   └── Explore  (explore.tsx)  ── invalid id ──────┤
│                                                   ▼
└── category/[id]  – one dynamic screen, pushed on top of the tabs
        ├── known id    → category name + "Products coming next"
        └── unknown id  → "Category not found"
```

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
      [id].tsx             Dynamic category screen
  components/
    CategoryCard.tsx
  constants/
    colors.ts
  data/
    categories.ts
```

## Test scenarios

| # | Steps | Expected result |
|---|---|---|
| 1 | Tap each of the 6 category cards | Opens the right category; the header title is the category name |
| 2 | Explore → "Open an invalid category" | "Category not found" is shown and nothing crashes |
| 3 | Header back arrow / Android Back / "Go back" | Returns to the previous tab |
| 4 | Look at the tab bar | Visible on Home and Explore, hidden on the category screen |
| 5 | Search box and category grid | A1 and A2 features still work |

## Milestone history

| Tag | What was added |
|---|---|
| `assignment-1` | Static Home: SafeAreaView, header with a flexDirection row, search TextInput, ScrollView, "Shop by Category" section, StyleSheet |
| `assignment-2` | Controlled search (`useState`, clear button, "Searching for" preview), `Category` type and data, reusable `CategoryCard`, `map` grid with `flexWrap`, Alert on tap |
| `assignment-3` | Root Stack + `(tabs)` layout, dynamic `category/[id]` route, `router.push`, `useLocalSearchParams`, `find`, `?.` / `??` title, "Category not found" |
