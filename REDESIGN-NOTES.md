# Brobean Mobile UI Refresh

## What changed

- Reworked the application navigation into four primary destinations: Home, Beans, Brews, and More.
- Replaced text-symbol navigation glyphs with consistent inline SVG icons.
- Kept secondary tools (Preparation methods, Recipe library, Equipment, Statistics, Settings) under More.
- Reworked the Home dashboard into a mobile-oriented coffee journal screen with a clear Log a brew action, active-bean summary, recent beans, and shortcuts to Methods and Recipes.
- Added a mobile-first visual layer for compact page headers, touch-sized controls, single-column library cards, bottom-sheet style forms, safe-area spacing, and bottom navigation.
- Kept the existing React Router, Zustand stores, repositories, Express API, SQLite persistence, and Capacitor setup. No backend schema or API behavior was intentionally changed.
- Added no new package dependencies.

## Validation status

- TypeScript/TSX syntax transpilation checked for the changed AppLayout and Dashboard files.
- Full `npm ci`, production build, and automated test suite were not run in this environment because the npm package cache was incomplete and dependency installation in offline mode failed.
- Please run these commands in the project directory after extracting the ZIP:

```powershell
npm ci
npm run build:web
npm test
```

The UI should still be reviewed on a physical Android device or a mobile browser viewport, especially forms, keyboard behavior, and safe-area spacing.
