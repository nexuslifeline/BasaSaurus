# Basa-Saurus Asset Checklist

Placeholder SVG components currently power the UI. Replace these with final 3D cartoon artwork when ready.

## Required replacements

### Mascot (`assets/characters/mascot/`)
- [ ] `happy.png`
- [ ] `excited.png`
- [ ] `thinking.png`
- [ ] `surprised.png`
- [ ] `celebrating.png`
- [ ] `encouraging.png`

Current temporary source: `src/components/mascot/DinosaurSvg.tsx`

### Dinosaurs (`assets/dinosaurs/`)
- [ ] `trex.png` (Tiko)
- [ ] `triceratops.png` (Trixie)
- [ ] `stegosaurus.png` (Stego)
- [ ] `brachiosaurus.png` (Brachy)
- [ ] `pterodactyl.png` (Ptero)

### Backgrounds (`assets/backgrounds/`)
- [ ] `home-island.png`
- [ ] `learning-island.png`

### Word illustrations (`assets/illustrations/`)
45 PNG/WebP images for Hulaan ang Salita, organized by level:

- [ ] `level-1/` — 15 beginner words (`pusa.png`, `aso.png`, ...)
- [ ] `level-2/` — 15 intermediate words (`mangga.png`, `payong.png`, ...)
- [ ] `level-3/` — 15 advanced words (`elepante.png`, `paruparo.png`, ...)

Use the master prompt in `assets/illustrations/IMAGE_PROMPT.md`.
Register each file in `src/data/imageRegistry.ts` with a static import.

Current temporary source: `src/components/illustrations/wordSvgs.tsx`

### Audio (`assets/audio/`)
- [ ] `syllables/*.mp3`
- [ ] `words/*.mp3`
- [ ] `sentences/*.mp3`
- [ ] `effects/correct.mp3`
- [ ] `effects/incorrect.mp3`
- [ ] `effects/celebrate.mp3`

Until recorded audio is available, `src/services/audioService.ts` uses Expo Speech (`fil-PH`) as a fallback.

## Rules
- Do not bake letters/words into illustration files.
- Keep mascot proportions consistent across expressions.
- Prefer optimized PNG/WebP for mobile.
