# CampusStore 🎒

A mobile app for browsing campus essentials (stationery, snacks, bottles and tiffins, hostel-room gear, study tech and sports items), built with **Expo + React Native + TypeScript + Expo Router**.

It is a **browsing app only**: there is no login, backend, cart or checkout. All data is local.

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with **Expo Go**, or press `a` for an Android emulator, `i` for an iOS simulator, or `w` for web.

## What's in this milestone (assignment-1)

- **Home screen** with a navy header: app name, tagline "Ready for your next class", and a row (`flexDirection: 'row'`) with the campus location and an "Open till 10 PM" badge.
- **Search bar**: a `TextInput` with a descriptive placeholder. It is uncontrolled for now.
- **ScrollView** with the "Shop by Category" title and intro text (category cards come in A2).
- **Explore tab** with store hours and the pick-up point.
- `SafeAreaView` from `react-native-safe-area-context`, all text inside `<Text>`, all styles in `StyleSheet.create`, and colours in `src/constants/colors.ts`.

## Folder tree

```text
src/
  app/
    _layout.tsx      Native tab navigator (Home + Explore)
    index.tsx        Home screen
    explore.tsx      Explore screen
  constants/
    colors.ts        Shared colour palette
```

## Test scenarios

| # | Steps | Expected result |
|---|---|---|
| 1 | Open the app | Home shows header, tagline, location row, search bar and "Shop by Category" without crashing |
| 2 | Scroll on a small phone | Content stays readable and the ScrollView scrolls |
| 3 | Tap the search bar | Keyboard opens and the placeholder is visible |
| 4 | Switch to the Explore tab | Store hours and pick-up point are shown |

## Milestone history

| Tag | What was added |
|---|---|
| `assignment-1` | Static Home: SafeAreaView, header with a flexDirection row, search TextInput, ScrollView, "Shop by Category" section, StyleSheet |
