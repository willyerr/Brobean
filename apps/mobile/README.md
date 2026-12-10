# Brobean Mobile — Expo

A native React Native + Expo frontend for Brobean. The existing Express + SQLite API remains a separate service and is not rewritten here.

## Requirements
- Node.js 22 LTS
- npm
- Expo Go (for quick device preview) or Android Studio (for an Android development build)

## Run
```bash
npm install
npx expo start
```
Scan the QR code with Expo Go. For an Android emulator, use `npm run android`.

## Connect to the existing API
1. Start the existing API from the repository root: `npm run dev:api`.
2. Copy `.env.example` to `.env`.
3. Set `EXPO_PUBLIC_API_URL` to the computer's LAN IP, e.g. `http://192.168.1.10:3000/api`.
4. Keep the phone and PC on the same Wi-Fi network and allow Node.js through Windows Firewall.

`localhost` on a physical phone points to the phone itself, not the development PC.

## Current implementation
- Native bottom-tab navigation: Home, Beans, Brew, Recipes, Profile.
- Bean Library with list, search, add, edit, and archive.
- Brew Log with add, rating, notes and brew parameter capture.
- Preparation Library list/create/archive and method parameter configuration.
- Recipe Library with local SQLite persistence and create/edit/delete.
- Dashboard metrics and recent brews.
- Offline cache for API data. Recipe records are stored locally with Expo SQLite.
- Existing web app remains separate; do not delete `apps/web`.

## Data and backend compatibility
The mobile API client uses the existing endpoints:
- `/beans`
- `/brews`
- `/preparations`
- `/preparations/:id/parameters`

This first mobile foundation intentionally keeps recipe data on-device because the current API has no recipe endpoints. Bean/Brew/Preparation operations require the API; cached lists remain viewable when the API is offline. This is not yet a full offline mutation queue.

## Workspace integration
Copy this folder to `apps/mobile` inside the Brobean monorepo. The existing API and `packages/shared` remain unchanged. If integrating from a standalone copy, keep the API project alongside this folder and configure the API URL.

## Verification
Run `npm run typecheck` after installing dependencies. Then test the flows on an Android device and verify API connectivity. Expo SDK package versions should be resolved by `npx expo install --check` for the SDK installed in your environment.
