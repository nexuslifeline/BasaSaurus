# Basa-Saurus

Tara, magbasa kasama ang mga dinosaur!

Offline-first Filipino/Tagalog reading adventure for children ages 4–6. Built with Expo, TypeScript, and Expo Router.

## Run

Expo SDK 58 requires **Node 22+** (Node 20 will show `EBADENGINE` warnings and may fail).

```bash
cd BasaSaurus
nvm use          # reads .nvmrc → Node 24
node -v          # should be v24.x
npm install
npm start
```

Then press `a` for Android, or scan the QR code with Expo Go.

If `nvm use` fails, install/switch manually: `nvm install 24 && nvm use 24`.

## Scripts

- `npm start` — start Expo dev server
- `npm run android` — open on Android
- `npm run ios` — open on iOS simulator
- `npm run typecheck` — TypeScript check

## Project layout

- `src/app/` — Expo Router screens
- `src/components/` — reusable UI
- `src/data/` — learning content
- `src/services/` — progress + audio
- `assets/` — illustrations and audio (placeholders documented in `assets/ASSETS.md`)

## Phase status

- **Phase 1:** project setup, design system, home, map, collection, settings
- **Phase 2:** Hulaan ang Salita — 3 levels × 15 words, 5 questions/round, level unlocks
- **Phase 3 (current):** all 6 map activities playable (pantig, buoin, hulaan, larawan, pangungusap, kuwento)
- **Next:** recorded audio, final 3D illustrations, polish

### Hulaan ang Salita levels

1. Madadaling Salita  
2. Katamtamang Salita  
3. Mas Mahahabang Salita  

Add final art under `assets/illustrations/level-*/` and register in `src/data/imageRegistry.ts`. See `assets/illustrations/IMAGE_PROMPT.md`.
