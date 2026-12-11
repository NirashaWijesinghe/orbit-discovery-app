# Orbit — Space & Science Discovery App

A cross-platform React Native (TypeScript) discovery app built for **IN3210 Mobile Applications Development (Assignment 2)**.

- **Index Number:** `234237`
- **Domain (last digit `7`):** Space & Science — powered by the [Spaceflight News API v4](https://api.spaceflightnewsapi.net/v4/articles/)
- **Twist (2nd-last digit `3`):** Share & Deep Link (`orbit://item/<id>`)
- **Bonus Feature:** Persistent Dark / Light mode toggle

---

## Features

- **Authentication:** Login (`POST /auth/login`) and simulated registration (`POST /users/add`) using DummyJSON, validated with `react-hook-form` and `Zod`. Auth tokens are stored in OS Keychain / Android Keystore via `react-native-keychain` (not `AsyncStorage` or `MMKV`), and cleared on logout.
- **Navigation:** Separate Auth stack (`Login`, `Register`) and main Bottom Tab navigator (`Discover`, `Favourites`) with a `Home -> Details` stack and strictly typed route params.
- **Discovery Feed:** Displays space news articles with cover images, source badges, relative timestamps, pull-to-refresh, loading skeletons, error state with retry, and empty state.
- **Article Details:** Receives only the article `id` via route params, fetches full details on its own via RTK Query, supports favourite toggling, native sharing, and opening the full source article in the browser.
- **Share & Deep Link (Twist):** Users can share any article using the native share sheet with a deep link formatted as `orbit://item/<id>`. Opening that link launches the app directly onto that article's Details screen.
- **Favourites Persistence:** Saved articles are stored in `AsyncStorage` and restored automatically when the app restarts.
- **Theme & UI:** Centralized theme tokens (colors, spacing, typography), Feather icons throughout, accessible touch targets (`>= 48dp`), and a persistent Dark / Light mode toggle.

---

## Screenshots

| Login | Home (Discover) | Details | Favourites | Share & Deep Link |
| :---: | :---: | :---: | :---: | :---: |
| ![Login](docs/screenshots/login.png) | ![Home](docs/screenshots/home.png) | ![Details](docs/screenshots/details.png) | ![Favourites](docs/screenshots/favourites.png) | ![Share & Deep Link](docs/screenshots/share_deeplink.png) |

---

## Architecture Overview

The project uses a feature-based folder structure that keeps API logic, state management, services, and UI separated:

```text
src/
├── api/
│   ├── apiSlice.ts                # Spaceflight News API v4 (RTK Query)
│   ├── authApi.ts                 # DummyJSON auth endpoints (RTK Query)
│   └── types.ts                   # Shared TypeScript interfaces
├── components/
│   ├── common/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── EmptyState.tsx
│   │   ├── ErrorRetry.tsx
│   │   ├── Icon.tsx               # Feather icon wrapper
│   │   ├── Input.tsx
│   │   └── LoadingSkeleton.tsx
│   └── ArticleCard.tsx
├── features/
│   ├── articles/
│   │   ├── HomeScreen.tsx
│   │   └── DetailsScreen.tsx
│   ├── auth/
│   │   ├── authSlice.ts
│   │   ├── authValidation.ts
│   │   ├── LoginScreen.tsx
│   │   └── RegisterScreen.tsx
│   ├── favourites/
│   │   ├── favouritesSlice.ts
│   │   └── FavouritesScreen.tsx
│   └── theme/
│       ├── theme.ts               # Light & dark theme tokens
│       └── themeSlice.ts
├── navigation/
│   ├── AppNavigator.tsx           # Root navigator + deep linking config
│   ├── AuthNavigator.tsx
│   ├── MainTabNavigator.tsx
│   └── types.ts                   # Typed route param lists
├── services/
│   ├── keychainService.ts         # react-native-keychain wrapper
│   └── shareService.ts            # Native Share API + deep link builder
├── store/
│   ├── hooks.ts
│   └── index.ts
└── utils/
    └── dateUtils.ts
```

---

## State Management Choice

I used **Redux Toolkit with RTK Query** (`spaceflightApi` and `authApi`) instead of writing manual async thunks or Redux-Saga for API requests. Since the app mainly fetches and displays remote space articles (both the feed and individual details by ID), RTK Query handles request caching, loading/error states, and pull-to-refresh (`refetch`) with minimal boilerplate. Local client state—authentication session, persistent favourites, and dark/light theme—is managed in dedicated Redux Toolkit slices (`authSlice`, `favouritesSlice`, `themeSlice`), with async thunks (`restoreSession`, `logoutUser`, `loadFavourites`) only where side effects with native storage are needed.

---

## Key Decisions

1. **RTK Query + Thin Redux Slices:** Keeping server state in RTK Query and local UI/session state in separate slices avoids mixing cached API responses with persisted user preferences and makes reducers straightforward to unit test.
2. **Feature-Based Folder Organization:** Grouping screens, validation schemas, and slices by feature (`articles`, `auth`, `favourites`, `theme`) while placing shared primitives in `src/components/common/` keeps each module self-contained and easy to navigate as the codebase grows.
3. **Deep Linking & ID-Only Details Route:** The `Details` screen accepts only `{ id }` in its route params instead of a full article object. This guarantees that opening a shared link like `orbit://item/40929` (configured via an Android `VIEW`/`DEFAULT`/`BROWSABLE` intent filter in `AndroidManifest.xml` and React Navigation's `linking` config) works identically to tapping a card from the feed, because the screen always fetches fresh data for that ID.
4. **Keychain for Tokens, AsyncStorage for Preferences:** Access tokens are isolated inside `keychainService.ts` using `react-native-keychain` (Android Keystore / iOS Keychain), while non-sensitive data (saved favourites and theme mode) uses `AsyncStorage` so it persists across restarts without weakening credential security.

---

## Setup & Running Locally

### Prerequisites
- Node.js >= 22
- Java JDK 21
- Android Studio & Android SDK

### 1. Install Dependencies
```bash
git clone https://github.com/NirashaWijesinghe/orbit-discovery-app.git
cd orbit-discovery-app
npm install --legacy-peer-deps
```

### 2. Run on Android
Start the Metro bundler in one terminal:
```bash
npm start
```

In a second terminal, build and launch on an Android emulator or connected device:
```bash
npm run android
```

> **Demo Login (DummyJSON):** Username `emilys` / Password `emilyspass` (or tap the quick-fill demo button on the Login screen).

### 3. Test Deep Linking via ADB
```bash
adb shell am start -W -a android.intent.action.VIEW -d "orbit://item/40929" com.orbitapp
```
This launches the app directly onto the Details screen for article `40929`.

### 4. Tests, Linting & Type Check
```bash
npm test            # Runs 4 Jest test suites (21 unit tests)
npm run lint        # Runs ESLint
npx tsc --noEmit    # Runs TypeScript type checking
```
