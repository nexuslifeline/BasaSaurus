# Basa-Saurus word illustrations

## Style
- Soft 3D clay / plush preschool cartoon (not photoreal, not flat icon)
- Friendly, bright, high-contrast silhouettes for ages 4–6
- Centered single subject, slight soft shadow on ground
- Background: soft cream `#FFF8E7` (matches app card) — no scene clutter
- No text, letters, watermarks, logos, or UI chrome
- Consistent lighting: soft key from upper-left, gentle bounce fill

## Palette anchors
- Leaf green `#5BBF6A`, sky `#7EC8E3`, warm orange `#FF8C42`, sun `#FFD93D`, cream `#FFF8E7`, bark brown `#8D6E63`

## Technical
- Square `1:1`, PNG, readable at 88–160px
- Filenames = `imageKey` lowercase: `pusa.png`, `paru-paro` → `paruparo.png`
- Paths:
  - `assets/illustrations/level-1/`
  - `assets/illustrations/level-2/`
  - `assets/illustrations/level-3/`

## Registry
Register in `src/data/imageRegistry.ts`. Missing keys fall back to SVG placeholders.
