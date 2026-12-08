# Visual language — Signal Ledger

## Inspiration

The brand system takes its core geometry and chromatic weight from the physical yellow-and-black «БУХГАЛТЕРСКИЕ УСЛУГИ» storefront sign in Volkovysk, elevated from low-light evening photography into a crisp, high-visibility Swiss architectural ledger language: **strong, solid, and dynamic**.

## Color tokens (`src/styles/tokens.css`)

| Role                 | Token            | Light (`Signal Daylight`) | Dark (`Night Vault`) | Usage                                                        |
| -------------------- | ---------------- | ------------------------- | -------------------- | ------------------------------------------------------------ |
| Signal yellow        | `--yellow`       | `#ffd100`                 | `#ffd100`            | Hero signboard plaque, primary CTAs, ticker, active controls |
| Carbon black         | `--black`        | `#0b0b0c`                 | `#0b0b0c`            | Structural ink, hero stage, dark bands, footer, hard borders |
| Primary canvas       | `--bg`           | `#f6f3ea`                 | `#0b0b0c`            | Main page background & subtle ledger grid backdrop           |
| Elevated surface     | `--bg-alt`       | `#ffffff`                 | `#141418`            | Cards, calculator controls, FAQ panels                       |
| Primary ink          | `--fg`           | `#0b0b0c`                 | `#f6f3ea`            | Body copy, headings, labels                                  |
| Muted ink            | `--fg-muted`     | `#45433c`                 | `#b9b5a8`            | Secondary descriptions                                       |
| Accessible gold text | `--accent-text`  | `#856100`                 | `#ffd100`            | High-contrast kickers and prices on light/dark surfaces      |
| Hard offset block    | `--shadow-color` | `#0b0b0c`                 | `#ffd100`            | Crisp 0-blur architectural offset shadows (`3px`–`8px`)      |

## Typography

Loaded with `next/font/google` (`latin`, `cyrillic`, `cyrillic-ext`) for complete Russian and Belarusian (`Ў`, `І`, `Ё`) glyph coverage:

- **Display (`--font-display`)**: `Oswald` (weights 500, 600, 700), uppercase, `line-height: 1.14` (hero plaque `1.06` with `clamp(1.85rem, 11.1cqi, 5.15rem)`).
- **Body (`--font-body`)**: `Golos Text` (weights 400, 500, 600, 700), `line-height: 1.6`.
- **Ledger / Monospace (`--font-mono`)**: `JetBrains Mono` (weights 400, 500, 600, 700) with `font-variant-numeric: tabular-nums` for BYN calculations, statutory calendar dates, and Volkovysk coordinates.

## Graphic accents & motion

- **Diagonal signal stripe (`.signal-stripe`)**: 10px 45° black-and-yellow architectural stripe separating page heroes and the footer.
- **Ledger grid (`.ledger-grid`)**: subtle 36px/44px accounting sheet coordinate grid behind primary utility sections.
- **Kinetic ticker**: smooth continuous CSS marquee listing Belarusian accounting disciplines, paused on hover and disabled under `prefers-reduced-motion: reduce`.
- **Tactile button lift**: `-2px, -2px` translate + expanded hard shadow on hover; `+2px, +2px` depress on active.

## Generated assets

Run `python3 scripts/generate-brand-assets.py` to regenerate:

- `public/icon-192.png`, `public/icon-512.png`, `public/apple-touch-icon.png`
- `public/og/og-ru.png`, `public/og/og-be.png`, `public/og/og-en.png` (1200×630)
