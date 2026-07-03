# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v57.0.0/ before writing any code.

## Project context

Olog Reader is an Expo SDK 57 / Expo Router prototype that recreates a Stripe Press-inspired library screen for ologreader.com. It has native bottom tabs for Library and Discover, a Profile route for appearance settings, an upload flow for PDF/EPUB files, generated/static 3D book covers, and a WebView reader route for opening readable book content.

The app state is intentionally in memory for now. Uploaded books, theme choice, accent color, and reading progress reset when the app reloads unless persistence is added later.

## Files to look at first

- `src/app/_layout.tsx` - root stack and provider boundary.
- `src/app/index.tsx` and `src/screens/navigation/IndexRedirect.tsx` - import-only redirect into the library tab.
- `src/app/(tabs)/_layout.tsx`, `library.tsx`, and `discover.tsx` - Expo Router native tabs.
- `src/app/profile.tsx` and `src/app/reader/[id].tsx` - profile and reader routes.
- `src/providers/ReaderProvider.tsx` - theme, accent, search, bundled books, uploaded books, and progress state.
- `src/screens/home/LibraryScreen.tsx`, `DiscoverScreen.tsx`, `ProfileScreen.tsx`, `ReaderScreen.tsx` - screen composition.
- `src/components/home/` - reusable header, search, upload, avatar, grid, shelf, and 3D book cover components.
- `src/screens/home/data.ts`, `types.ts`, and `home.style.tsx` - sample data, shared types, and the design system.
- `src/utils/bookAssets.ts` and `src/utils/readerHtml.ts` - cover extraction and WebView reader HTML helpers.
- `assets/images/book-covers/`, `assets/images/discover-covers/`, and `assets/books/` - bundled visual/book assets.
- `src/components/home/__tests__/` - component tests for the reusable home UI.

## Commands

- Install deps: `pnpm install`.
- Start app: `pnpm start`.
- Run iOS/Android/web: `pnpm ios`, `pnpm android`, `pnpm web`.
- Typecheck: `pnpm exec tsc --noEmit`.
- Component tests: `pnpm test`.

## Testing notes

Tests use `jest-expo` and `@testing-library/react-native`, matching the current Expo unit testing guidance. Provider, router, gesture, reanimated, and document picker behavior is mocked at the boundary so component tests stay focused on UI wiring.

When adding components, prefer small tests beside the component area under `src/components/home/__tests__/` unless the code belongs to a different feature folder.

## Known caveats

- The reader uses an Expo Go-compatible WebView path. PDF/EPUB support depends on generated HTML and local/base64 content.
- Some sample books are decorative/unsupported and intentionally show the reader fallback.
- `pnpm-workspace.yaml` pins transitive build-script approvals for pnpm 11. Do not loosen those unless a dependency genuinely requires a build script.
