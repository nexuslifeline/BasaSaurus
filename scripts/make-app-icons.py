#!/usr/bin/env python3
"""Build Expo icon / adaptive / splash / favicon assets from a source square image."""

from __future__ import annotations

import math
import sys
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"
SKY = (126, 200, 227)  # #7EC8E3


def load_square(src: Path, size: int = 1024) -> Image.Image:
    img = Image.open(src).convert("RGBA")
    # Center-crop to square then resize
    w, h = img.size
    side = min(w, h)
    left = (w - side) // 2
    top = (h - side) // 2
    img = img.crop((left, top, left + side, top + side))
    return img.resize((size, size), Image.Resampling.LANCZOS)


def fill_sky(img: Image.Image) -> Image.Image:
    base = Image.new("RGBA", img.size, (*SKY, 255))
    return Image.alpha_composite(base, img)


def make_icon(src: Image.Image, size: int = 1024) -> Image.Image:
    """Full-bleed sky square with mascot (slight safe pad)."""
    filled = fill_sky(src)
    pad = int(size * 0.04)
    inner = size - pad * 2
    subject = filled.resize((inner, inner), Image.Resampling.LANCZOS)
    out = Image.new("RGB", (size, size), SKY)
    out.paste(subject.convert("RGB"), (pad, pad))
    return out


def make_foreground(src: Image.Image, size: int = 1024) -> Image.Image:
    """Transparent foreground for Android adaptive icon (safe ~66% zone)."""
    img = fill_sky(src)
    pix = img.load()
    cx = cy = size / 2
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    op = out.load()
    for y in range(size):
        for x in range(size):
            r, g, b, a = pix[x, y]
            # Knock out sky-blue background
            if abs(r - SKY[0]) < 32 and abs(g - SKY[1]) < 32 and abs(b - SKY[2]) < 32:
                continue
            # Soft edge: also near-sky
            if abs(r - 150) < 40 and abs(g - 210) < 30 and abs(b - 230) < 30:
                dist = math.hypot(x - cx, y - cy)
                if dist > size * 0.22:
                    continue
            op[x, y] = (r, g, b, 255)

    bbox = out.getbbox()
    if not bbox:
        return out
    subject = out.crop(bbox)
    target = int(size * 0.72)
    sw, sh = subject.size
    scale = target / max(sw, sh)
    nw, nh = max(1, int(sw * scale)), max(1, int(sh * scale))
    subject = subject.resize((nw, nh), Image.Resampling.LANCZOS)
    fg = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    fg.paste(subject, ((size - nw) // 2, (size - nh) // 2 + 16), subject)
    return fg


def make_monochrome(fg: Image.Image) -> Image.Image:
    mono = Image.new("RGBA", fg.size, (0, 0, 0, 0))
    fp = fg.load()
    mp = mono.load()
    w, h = fg.size
    for y in range(h):
        for x in range(w):
            if fp[x, y][3] > 40:
                mp[x, y] = (255, 255, 255, 255)
    return mono


def main() -> None:
    src_path = Path(sys.argv[1]) if len(sys.argv) > 1 else None
    if src_path is None or not src_path.exists():
        raise SystemExit("Usage: make-app-icons.py <source-image>")

    src = load_square(src_path, 1024)
    icon = make_icon(src, 1024)
    fg = make_foreground(src, 1024)
    mono = make_monochrome(fg)
    bg = Image.new("RGB", (1024, 1024), SKY)

    icon.save(ASSETS / "icon.png", "PNG", optimize=True)
    icon.save(ASSETS / "splash-icon.png", "PNG", optimize=True)
    fg.save(ASSETS / "android-icon-foreground.png", "PNG", optimize=True)
    bg.save(ASSETS / "android-icon-background.png", "PNG", optimize=True)
    mono.save(ASSETS / "android-icon-monochrome.png", "PNG", optimize=True)
    icon.resize((48, 48), Image.Resampling.LANCZOS).save(
        ASSETS / "favicon.png", "PNG", optimize=True
    )
    icon.save(ASSETS / "basasaurus-icon-source.png", "PNG", optimize=True)
    print("Wrote Expo icon assets from", src_path)


if __name__ == "__main__":
    main()
