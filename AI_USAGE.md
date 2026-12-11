# AI Usage

**Course:** IN3210 Mobile Applications Development — Assignment 2  
**Index Number:** `234237`

## What I Used AI For

- Drafting TypeScript interfaces for the Spaceflight News API v4 response payload (`Article`, `PaginatedArticlesResponse`, `Author`) and DummyJSON auth responses.
- Generating initial boilerplate for the centralized light/dark theme tokens (`src/features/theme/theme.ts`), common UI primitives (`Button`, `Input`, `LoadingSkeleton`, `ErrorRetry`), and RTK Query API slices.
- Drafting initial Jest unit test cases for Zod validation schemas, Redux reducers, and date helper utilities.
- Troubleshooting Android Gradle and Metro bundler compatibility issues during local testing.

## Cases Where I Corrected or Changed AI Output

### 1. Zod v4 Compatibility Issue with Hermes & Metro
- **What happened:** The initial dependency installation pulled `zod` v4 (`^4.6.7`). When bundling the app in Metro, it first failed with a Babel transform error on `export * as core from "../core/index.js"`, and after adding `@babel/plugin-transform-export-namespace-from`, Hermes threw a runtime syntax compilation error inside `zod/v4`.
- **Change made:** I downgraded `zod` to `3.25.76` (which keeps Zod v3 as default for Hermes while still exposing `./v4/core` required by `eslint-plugin-react-hooks`) and `@hookform/resolvers` to `3.10.0` in `package.json`, kept the existing Zod schemas intact, re-ran ESLint and all 21 Jest unit tests, and verified the app loaded cleanly on the Android emulator.

### 2. Duplicate `Feather.ttf` Font Asset Breaking Android Build
- **What happened:** Both `apply from: "../../node_modules/react-native-vector-icons/fonts.gradle"` in `android/app/build.gradle` and a manually copied `Feather.ttf` in `android/app/src/main/assets/fonts/` were present, causing `:app:mergeDebugAssets` to fail with a duplicate resource error.
- **Change made:** Removed the manually copied `android/app/src/main/assets/fonts/Feather.ttf` file so `fonts.gradle` serves as the single source for packaging Feather icons during the build.

### 3. `react-hook-form` `handleSubmit` Typing with React Native 0.88 / React 19
- **What happened:** Passing `onPress={handleSubmit(onSubmit)}` directly to the custom `Button` component caused TypeScript `TS2322` errors because React Native's `GestureResponderEvent` did not match `react-hook-form`'s `BaseSyntheticEvent` type signature.
- **Change made:** Updated `LoginScreen.tsx` and `RegisterScreen.tsx` to invoke `onPress={() => handleSubmit(onSubmit)()}`, keeping strict TypeScript checks passing with zero errors.

### 4. Android Deep Link Intent Filter (`BROWSABLE` Category)
- **What happened:** A basic `<intent-filter>` with only `VIEW` and `DEFAULT` is not enough for custom `orbit://item/<id>` links opened from external apps or browsers.
- **Change made:** Added `<category android:name="android.intent.category.BROWSABLE" />` alongside `DEFAULT` and `VIEW` in `android/app/src/main/AndroidManifest.xml`, and verified direct routing to `DetailsScreen` via `adb shell am start`.

### 5. Jest Mock for `@react-native-async-storage/async-storage`
- **What happened:** The generated `jest.setup.js` imported `@react-native-async-storage/async-storage/jest/async-storage-mock`, which failed module resolution in Jest with the installed v3 package.
- **Change made:** Replaced it with an explicit inline `jest.mock(...)` providing promise-based mock functions (`getItem`, `setItem`, `removeItem`, `clear`) and enabled `env: { jest: true }` in `.eslintrc.js` so both `npm test` and `npm run lint` pass cleanly.
