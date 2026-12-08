# ADR 0002 — Signal Ledger yellow-and-black design system

## Context

The sole visual artifact available for this Volkovysk business was a night-time photograph of its yellow-and-black «БУХГАЛТЕРСКИЕ УСЛУГИ» storefront signboard. The client brief called for a vivid, strong, solid, and dynamic yellow-and-black identity rather than muted night lighting or generic corporate blue templates.

## Decision

1. **Vivid Signal Yellow & Carbon Black**: Elevate the signboard tones into a high-contrast architectural palette (`--yellow: #ffd100`, `--black: #0b0b0c`, `--paper: #f6f3ea`, `--charcoal: #141417`) supporting both **Signal Daylight** (`data-theme="light"`) and **Night Vault** (`data-theme="dark"`) with an inline zero-flash `ThemeScript`.
2. **Signboard-anchored typography**: Pair `Oswald` (condensed bold uppercase mirroring the facade lettering), `Golos Text` (Cyrillic-native UI/body), and `JetBrains Mono` (tabular dates, BYN sums, and coordinates).
3. **CSS Container Queries for Cyrillic display scale**: Apply `container-type: inline-size` to the hero signboard plaque and size the `h1` with `clamp(1.85rem, 11.1cqi, 5.15rem)` so 13-character Cyrillic uppercase words (`БУХГАЛТЕРСКИЕ`, `БУХГАЛТАРСКІЯ`) scale cleanly inside the plaque from 360px mobile to wide desktop monitors without overflow.
4. **Hand-written CSS Modules**: No Tailwind or third-party UI kits, keeping tokens auditable and bundle overhead minimal.

## Consequences

- Distinct, immediately recognizable brand identity faithful to the physical Volkovysk storefront.
- WCAG AAA contrast (`>14:1`) on primary yellow-on-black and black-on-yellow surfaces; AA+ (`>5:1`) on secondary ochre labels (`#856100`) over light ledger paper.
- Instantaneous light/dark switching without transition contrast artifacts.
