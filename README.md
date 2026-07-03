# Olog Reader

Olog Reader is an Expo SDK 57 prototype for a Stripe Press-inspired library experience for ologreader.com. It includes a warm editorial library UI, Discover shelves, 3D book cards, profile appearance settings, PDF/EPUB upload, and a WebView reader route.

## Run

```bash
pnpm install
pnpm start
```

Useful commands:

```bash
pnpm ios
pnpm android
pnpm web
pnpm exec tsc --noEmit
pnpm test
```

This project uses Expo Router file-based routing and Expo SDK 57 APIs. Before changing Expo-specific code, check the versioned docs: https://docs.expo.dev/versions/v57.0.0/

## Files To Look At

- `src/app/_layout.tsx` - root stack and `ReaderProvider`.
- `src/app/(tabs)/_layout.tsx` - native Library/Discover tabs.
- `src/app/(tabs)/library.tsx` and `src/app/(tabs)/discover.tsx` - tab route entry files.
- `src/app/profile.tsx` - profile and appearance route.
- `src/app/reader/[id].tsx` - dynamic reader route.
- `src/providers/ReaderProvider.tsx` - in-memory theme, search, uploads, sample books, and progress state.
- `src/screens/home/` - Library, Discover, Profile, Reader screens plus shared data/types/styles.
- `src/components/home/` - reusable header, avatar, upload, search, grid, shelf, and 3D cover components.
- `src/utils/bookAssets.ts` and `src/utils/readerHtml.ts` - cover extraction and reader HTML generation.
- `assets/images/book-covers/`, `assets/images/discover-covers/`, `assets/books/` - bundled visual and book assets.
- `src/components/home/__tests__/` - component tests.

## App Behavior

- Library and Discover are real Expo Router native tabs.
- Avatar opens `/profile`, where the user can switch theme mode and accent color.
- Search filters the current library/discover content through provider state.
- Plus button opens the system document picker for PDF and EPUB uploads.
- Uploaded books are kept in memory and appear at the top of Library.
- Tapping a book opens `/reader/[id]`; readable PDF/EPUB items render in a WebView, unsupported items show a fallback.

## Tests

Tests are configured with `jest-expo` and `@testing-library/react-native`, following Expo's unit testing guide: https://docs.expo.dev/develop/unit-testing/

Run:

```bash
pnpm test
```

The current component tests cover search text updates, PDF/EPUB picker wiring, library grid navigation/empty state, and the Discover shelf horizontal scroll props.
