#!/usr/bin/env python3
"""Rebuild src/data/imageRegistry.ts from assets/illustrations/level-*/{imageKey}.png."""

from __future__ import annotations

from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ILLUSTRATIONS = ROOT / "assets" / "illustrations"
OUT = ROOT / "src" / "data" / "imageRegistry.ts"


def collect() -> list[tuple[str, int, str]]:
    rows: list[tuple[str, int, str]] = []
    for level in (1, 2, 3):
        folder = ILLUSTRATIONS / f"level-{level}"
        if not folder.is_dir():
            continue
        for path in sorted(folder.glob("*.png")):
            if path.name.startswith("."):
                continue
            key = path.stem
            rel = f"../../assets/illustrations/level-{level}/{path.name}"
            rows.append((key, level, rel))
    return rows


def main() -> None:
    rows = collect()
    lines = [
        "import type { ImageSourcePropType } from 'react-native';",
        "",
        "import { allWordDefinitions } from '@/data/words/index';",
        "",
        "/**",
        " * Static image registry for word illustrations.",
        " * AUTO-synced by scripts/sync-image-registry.py — prefer regenerating over hand-edits.",
        " */",
        "",
        "type ImageMap = Record<string, ImageSourcePropType>;",
        "",
        "export const wordImageByKey: ImageMap = {",
    ]
    for key, _level, rel in rows:
        lines.append(f"  '{key}': require('{rel}'),")
    lines.extend(
        [
            "};",
            "",
            "export const wordImageById: ImageMap = {};",
            "",
            "export function getWordImageSource(",
            "  imageKey: string,",
            "  wordId?: string,",
            "): ImageSourcePropType | null {",
            "  if (wordId && wordImageById[wordId]) {",
            "    return wordImageById[wordId];",
            "  }",
            "  return wordImageByKey[imageKey] ?? null;",
            "}",
            "",
            "export function getMissingIllustrationKeys(): string[] {",
            "  return allWordDefinitions",
            "    .map((word) => word.imageKey)",
            "    .filter((key, index, list) => list.indexOf(key) === index)",
            "    .filter((key) => !wordImageByKey[key]);",
            "}",
            "",
        ]
    )
    OUT.write_text("\n".join(lines), encoding="utf-8")
    print(f"Registered {len(rows)} PNGs → {OUT.relative_to(ROOT)}")
    by_level = {1: 0, 2: 0, 3: 0}
    for _key, level, _rel in rows:
        by_level[level] += 1
    print(f"  level-1: {by_level[1]} | level-2: {by_level[2]} | level-3: {by_level[3]}")


if __name__ == "__main__":
    main()
