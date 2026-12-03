# Brobean UI Refresh

This refresh simplifies the presentation layer while preserving the existing application architecture.

## What changed
- Reworked the application shell for a mobile-first experience.
- Added a compact mobile header and a four-item bottom navigation: Home, Beans, Brews, More.
- Moved less-frequent destinations (Preparation methods, Recipe library, Equipment, Statistics, Settings) into the More page.
- Kept desktop sidebar navigation for larger screens.
- Updated the visual tokens to a neutral canvas, white surfaces, soft borders, rounded cards, and a terracotta accent inspired by the supplied reference.
- Reduced heading scale and card density, improved touch target sizing, and made library forms use a bottom-sheet pattern on mobile.

## Architecture and data
- No API routes, database migrations, repository interfaces, Zustand stores, or data models were changed for this UI refresh.
- Existing React Router routes remain available.
- Existing web/native repository selection remains unchanged.
- Recipe Library storage remains as implemented in the current branch; this visual refresh does not migrate it to the API.

## Validation
- Source and route imports were reviewed after the layout changes.
- Automated build and tests were not run in this environment because dependencies are not installed in the supplied source archive and package installation was not performed.
