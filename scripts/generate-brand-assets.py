#!/usr/bin/env python3
"""
Generates deterministic yellow-and-black architectural brand assets:
  - public/icon-192.png
  - public/icon-512.png
  - public/apple-touch-icon.png
  - public/og/og-ru.png (1200x630)
  - public/og/og-be.png (1200x630)
  - public/og/og-en.png (1200x630)
"""
from __future__ import annotations

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
OG_DIR = PUBLIC / "og"

BLACK = (11, 11, 12)
CHARCOAL = (22, 22, 26)
YELLOW = (255, 209, 0)
PAPER = (246, 243, 234)
GRID = (36, 33, 20)

SANS_CANDIDATES = [
    "/usr/share/fonts/opentype/urw-base35/NimbusSansNarrow-Bold.otf",
    "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
]

MONO_CANDIDATES = [
    "/usr/share/fonts/truetype/liberation/LiberationMono-Bold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf",
]


def load_font(candidates: list[str], size: int) -> ImageFont.FreeTypeFont:
    for candidate in candidates:
        path = Path(candidate)
        if path.exists():
            return ImageFont.truetype(str(path), size=size)
    return ImageFont.load_default()


def generate_icon(size: int, out_path: Path) -> None:
    img = Image.new("RGB", (size, size), BLACK)
    draw = ImageDraw.Draw(img)

    pad = max(4, round(size * 0.09))
    draw.rectangle([pad, pad, size - pad, size - pad], fill=YELLOW, outline=BLACK, width=max(2, size // 32))

    # Three architectural ledger bars matching src/app/icon.svg
    bar_x0 = round(size * 0.22)
    bar_x1 = round(size * 0.78)
    bar_h = max(4, round(size * 0.11))

    y1 = round(size * 0.25)
    y2 = round(size * 0.45)
    y3 = round(size * 0.65)

    draw.rectangle([bar_x0, y1, bar_x1, y1 + bar_h], fill=BLACK)
    draw.rectangle([bar_x0, y2, bar_x1, y2 + bar_h], fill=BLACK)
    draw.rectangle([bar_x0, y3, round(size * 0.56), y3 + bar_h], fill=BLACK)
    draw.rectangle([round(size * 0.66), y3, bar_x1, y3 + bar_h], fill=BLACK)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(out_path, "PNG", optimize=True)


def draw_hazard_stripe(draw: ImageDraw.ImageDraw, y0: int, y1: int, width: int) -> None:
    draw.rectangle([0, y0, width, y1], fill=YELLOW)
    step = 34
    stripe_w = 16
    for x in range(-60, width + 60, step):
        poly = [(x, y1), (x + stripe_w, y1), (x + stripe_w + (y1 - y0), y0), (x + (y1 - y0), y0)]
        draw.polygon(poly, fill=BLACK)


def generate_og(locale: str, eyebrow: str, line1: str, line2: str, sub: str, foot: str) -> None:
    w, h = 1200, 630
    img = Image.new("RGB", (w, h), BLACK)
    draw = ImageDraw.Draw(img)

    # Architectural ledger grid
    for x in range(0, w, 48):
        draw.line([(x, 0), (x, h)], fill=GRID, width=1)
    for y in range(0, h, 48):
        draw.line([(0, y), (w, y)], fill=GRID, width=1)

    # Hazard stripe bottom
    draw_hazard_stripe(draw, h - 22, h, w)

    # Signboard plaque with hard architectural offset block
    px0, py0, px1, py1 = 76, 84, 1124, 434
    draw.rectangle([px0 + 14, py0 + 14, px1 + 14, py1 + 14], fill=(112, 92, 0))
    draw.rectangle([px0, py0, px1, py1], fill=YELLOW, outline=BLACK, width=5)

    # Top strip inside plaque
    font_meta = load_font(MONO_CANDIDATES, 22)
    font_sub = load_font(MONO_CANDIDATES, 23)
    font_foot = load_font(MONO_CANDIDATES, 24)
    font_title = load_font(SANS_CANDIDATES, 108)

    draw.text((px0 + 36, py0 + 24), eyebrow, fill=BLACK, font=font_meta)
    # Corner squares
    draw.rectangle([px1 - 66, py0 + 28, px1 - 52, py0 + 42], fill=BLACK)
    draw.rectangle([px1 - 44, py0 + 28, px1 - 30, py0 + 42], fill=BLACK)
    draw.line([(px0 + 28, py0 + 66), (px1 - 28, py0 + 66)], fill=BLACK, width=3)

    # Centered giant signboard typography
    cx = (px0 + px1) // 2
    b1 = draw.textbbox((0, 0), line1, font=font_title)
    w1 = b1[2] - b1[0]
    draw.text((cx - w1 // 2, py0 + 82), line1, fill=BLACK, font=font_title)

    b2 = draw.textbbox((0, 0), line2, font=font_title)
    w2 = b2[2] - b2[0]
    draw.text((cx - w2 // 2, py0 + 194), line2, fill=BLACK, font=font_title)

    # Bottom strip inside plaque
    draw.line([(px0 + 28, py1 - 56), (px1 - 28, py1 - 56)], fill=BLACK, width=3)
    bs = draw.textbbox((0, 0), sub, font=font_sub)
    ws = bs[2] - bs[0]
    draw.text((cx - ws // 2, py1 - 42), sub, fill=BLACK, font=font_sub)

    # Footer bar on obsidian canvas
    draw.rectangle([76, 480, 1124, 560], fill=CHARCOAL, outline=YELLOW, width=2)
    draw.rectangle([96, 511, 112, 527], fill=YELLOW)
    draw.text((130, 506), foot, fill=PAPER, font=font_foot)

    OG_DIR.mkdir(parents=True, exist_ok=True)
    img.save(OG_DIR / f"og-{locale}.png", "PNG", optimize=True)


def main() -> None:
    generate_icon(192, PUBLIC / "icon-192.png")
    generate_icon(512, PUBLIC / "icon-512.png")
    generate_icon(180, PUBLIC / "apple-touch-icon.png")

    generate_og(
        "ru",
        "ВОЛКОВЫСК · 53°09'N 24°27'E",
        "БУХГАЛТЕРСКИЕ",
        "УСЛУГИ",
        "УЧЁТ · НАЛОГИ · ОТЧЁТНОСТЬ · КАДРЫ · 1С",
        "ОСН · УСН · ИП · ЭСЧФ · ФСЗН · ГРОДНЕНСКАЯ ОБЛАСТЬ",
    )
    generate_og(
        "be",
        "ВАЎКАВЫСК · 53°09'N 24°27'E",
        "БУХГАЛТАРСКІЯ",
        "ПАСЛУГІ",
        "УЛІК · ПАДАТКІ · СПРАВАЗДАЧНАСЦЬ · КАДРЫ · 1С",
        "АСП · ССП · ІП · ЭРЧФ · ФСАН · ГРОДЗЕНСКАЯ ВОБЛАСЦЬ",
    )
    generate_og(
        "en",
        "VOLKOVYSK · 53°09'N 24°27'E",
        "ACCOUNTING",
        "SERVICES",
        "BOOKKEEPING · TAX · PAYROLL · REPORTING · 1C",
        "OSN · USN · SOLE PROP · VAT · FSZN · GRODNO REGION, BELARUS",
    )
    print("Generated icons and localized OG images.")


if __name__ == "__main__":
    main()
