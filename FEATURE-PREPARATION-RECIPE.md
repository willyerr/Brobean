# Brobean – Preparation & Recipe Library

## What's included

- Preparation Library with search and archived-method visibility.
- Built-in preparation methods are view-only; custom methods can be created, edited, and archived/restored.
- Custom preparation parameters can be enabled/disabled and are grouped by before/during/after brewing.
- Recipe Library with create, view, edit, delete, and search for personal recipes.
- Recipe fields include brewing method, coffee/water dose, ratio, grind, temperature, duration, steps, and notes.
- Shortcuts from Brew Log to both libraries; preparation methods continue to feed the existing Brew Log method selector.

## Storage notes

- Preparation methods and their parameter settings use the existing API/SQLite repository on web and the existing Capacitor SQLite repository on Android.
- Custom recipes currently use browser/WebView `localStorage` (`brobean.custom-recipes.v1`). Recipes are stored on the device/browser profile and are not synchronized to the API or other devices.

## Verification

All 32 TypeScript/TSX source files passed a TypeScript transpilation syntax check. A full `npm run build:web` and Vitest run could not be completed in this environment because dependency installation timed out and the uploaded archive did not include the web workspace dependencies. Run `npm ci`, then `npm run build:web` and `npm test` on the development machine before merging/releasing.
