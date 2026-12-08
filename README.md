## About

### Description

«Бухгалтерские услуги» («Бухгалтарскія паслугі» / Accounting Services) is a statically prerendered trilingual (`ru`, `be`, `en`) website for an accounting and tax practice in Volkovysk, Grodno Region, Belarus. Built from scratch for local business handoff, it presents full-cycle bookkeeping for LLCs and unitary enterprises (OSN & USN), sole proprietor (IP) support, VAT & e-invoicing (`vat.gov.by`), payroll and FSZN social security filings, historical ledger restoration, an interactive BYN monthly fee estimator, a filterable Belarus tax & reporting calendar, and a zero-backend consultation brief builder.

The visual identity — **Signal Ledger** — is derived directly from the vivid yellow-and-black «БУХГАЛТЕРСКИЕ УСЛУГИ» storefront signboard in Volkovysk, elevated from a night photograph into a razor-sharp architectural system: luminous signal yellow (`#FFD100`), carbon black (`#0B0B0C`), and crisp ledger paper (`#F6F3EA`) across both **Signal Daylight** (`light`) and **Night Vault** (`dark`) modes, paired with condensed uppercase `Oswald` display headings, `Golos Text` body typography, and tabular `JetBrains Mono` readouts.

![Accounting Services Volkovysk landing page](docs/qa/screenshots/desktop-hero.jpg)

### Technologies

Development: Visual Studio Code, Artificial intelligence assistance  
Framework: Next.js 16 (App Router, Turbopack), React 19, TypeScript (strict)  
Internationalisation: next-intl 4 — Russian (`ru`), Belarusian (`be`), English (`en`)  
Styling: hand-written CSS Modules, CSS custom properties, CSS container queries (`cqi`), dual light/dark themes (no Tailwind, no UI kit)  
Typography: `Oswald`, `Golos Text`, `JetBrains Mono` (Latin, Cyrillic & Cyrillic-Ext subsets via `next/font/google`)  
Graphics & SEO: custom geometric SVG icon (`src/app/icon.svg`), generated PNG PWA icons and localized Open Graph cards (`scripts/generate-brand-assets.py`), `AccountingService` JSON-LD, `sitemap.xml`, `robots.txt`  
Formatting and checks: Prettier, ESLint, TypeScript, Vitest, custom i18n parity script (`scripts/check-i18n.mjs`)  
Deployment: Vercel (fully static prerendering across all locales, security headers, zero runtime dependencies)  
Version control: Git, GitHub

### Documentation

- [AGENTS.md](AGENTS.md) — project guide for artificial-intelligence agents
- [docs/specs](docs/specs) — feature specifications and acceptance criteria
- [docs/decisions](docs/decisions) — architecture decision records
- [docs/design](docs/design) — Signal Ledger visual language, palette, and typography
- [docs/content](docs/content) — client handoff checklist, translation policy, and glossary
- [docs/qa](docs/qa) — visual/interactive verification report and screenshots
- [docs/ops](docs/ops) — GitHub and Vercel deployment runbook

### Agent and model

- Agent: Antigravity
- Model: Gemini 4 Neon (Extra High)

The website was designed, built, verified, and documented with this agent/model pair. Every commit in this repository records the same attribution as `Agent:` and `Model:` Git trailers; agent and model metadata stays strictly outside user-facing copy, message catalogues, and application code.

## State

### Path

1. Clarified domain scope directly from the Volkovysk «БУХГАЛТЕРСКИЕ УСЛУГИ» signboard photo and established the single-file placeholder handoff contract (`src/content/office.ts`)
2. Scaffolded the Next.js 16 + `next-intl` 4 + strict TypeScript + pnpm 11 workspace matching the Digital Belarus studio conventions
3. Defined the **Signal Ledger** yellow-and-black design system (`#FFD100` / `#0B0B0C` / `#F6F3EA`) with zero-flash `ThemeScript` and `ThemeSwitcher` across Signal Daylight and Night Vault modes
4. Authored complete Russian (`ru`), Belarusian (`be`), and English (`en`) message catalogues (`384` leaf entries) plus authentic Belarusian accounting services, 10 statutory tax deadlines, and a pure BYN cost calculator
5. Implemented all seven localized routes (`Home`, `Services`, `Pricing`, `Calendar`, `About`, `Contacts`, `Privacy`), trilingual `global-not-found`, `AccountingService` JSON-LD, sitemap, robots, manifest, and deterministic OG/PWA icon generation
6. Verified `pnpm check` (`tsc`, `eslint`, `check:i18n`, `vitest`), production static prerendering (`27/27` pages), and real browser QA across desktop (`1440×900`), mobile (`390×844`), dark mode, and all three languages — tuning CSS container-query signboard typography (`cqi`), Cyrillic diacritic leading, and single-line header links
7. Documented architecture, design tokens, client handoff instructions, QA results, and deployment runbook; published to GitHub and deployed to Vercel

### Pages

| Route                   | Contents                                                                                                                             |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `/`                     | Redirects to the visitor's preferred locale, falling back to `/ru`                                                                   |
| `/{locale}`             | Home: signboard hero plaque, spec card, kinetic ticker, pillars, services, process, BYN calculator, Volkovysk sectors, FAQ, CTA band |
| `/{locale}/services`    | Filterable 6-service accounting directory (`bookkeeping`, `taxes`, `payroll`, `audit`) + daily software stack                        |
| `/{locale}/pricing`     | 4 transparent BYN plans (`Zero`, `IP`, `USN`, `OSN & Trade`), interactive BYN calculator, contract guarantees                        |
| `/{locale}/calendar`    | Interactive Belarus statutory tax & reporting calendar (`IMNS`, `FSZN`, `vat.gov.by`, `Belgosstrakh`, `Belstat`)                     |
| `/{locale}/about`       | Practice overview, outsourcing rationale, four operating principles, and client-handoff readiness note                               |
| `/{locale}/contacts`    | Volkovysk office card + client-side consultation brief builder (pre-filled from calculator or services)                              |
| `/{locale}/privacy`     | Zero-cookie, zero-tracking, and contractual confidentiality policy                                                                   |
| `/robots.txt`           | Crawler rules and sitemap URL                                                                                                        |
| `/sitemap.xml`          | All localized routes across `ru`, `be`, `en` with `hreflang` alternates                                                              |
| `/manifest.webmanifest` | PWA manifest with yellow/black theme colors and icons                                                                                |

### To-dos

- Replace placeholder phone, email, Telegram handle, street address, and UNP in `src/content/office.ts` (and set `isDemoHandoff: false`) upon client handoff — see [docs/content/handoff-checklist.md](docs/content/handoff-checklist.md)
- Confirm final BYN service starting rates and monthly calculator multipliers with the Volkovysk practice owner
- Optionally connect a custom `.by` domain in Vercel Project → Domains (canonical URLs and `hreflang` follow `NEXT_PUBLIC_SITE_URL` / `VERCEL_PROJECT_PRODUCTION_URL` automatically)
- Add automated Playwright visual-regression checks in CI if the site grows beyond a static brochure

## Usage

### Requirements

Node.js 24+, pnpm 11+ (Python 3 + Pillow only when regenerating PNG icons or OG cards).

### Install

```bash
pnpm install
```

### Run

```bash
pnpm dev          # http://localhost:3000 → redirects to /ru
```

### Build

```bash
pnpm build        # production build, all three locales statically pre-rendered
pnpm start        # serve the production build
```

### Check

```bash
pnpm check        # typecheck + lint + i18n parity + vitest unit tests
pnpm format       # write Prettier formatting
pnpm format:check # verify Prettier formatting
```

### Regenerate brand assets

```bash
python3 scripts/generate-brand-assets.py   # regenerates public/icon-*.png, apple-touch-icon.png, public/og/og-{ru,be,en}.png
```

### Visit

Production: [https://accounting-volkovysk.vercel.app](https://accounting-volkovysk.vercel.app)

- Russian — <https://accounting-volkovysk.vercel.app/ru>
- Belarusian — <https://accounting-volkovysk.vercel.app/be>
- English — <https://accounting-volkovysk.vercel.app/en>

See [docs/ops/vercel-deployment.md](docs/ops/vercel-deployment.md) for deployment metadata, manual redeploy steps, and rollback instructions.

### Clone

```bash
git clone https://github.com/kuzminklk/accounting-volkovysk
cd accounting-volkovysk
```

Note: inside the parent studio workspace (`kuzminklk/artificial-intelligence`), the local directory path is `web/legal-consultation`, while the standalone repository and Vercel project use `accounting-volkovysk` to match the verified accounting services domain.

## Structure

```text
messages/            ru.json (source), be.json, en.json — every user-facing string (384 leaf entries)
public/
  og/                generated per-locale 1200×630 Open Graph PNG cards
  icon-192.png       generated PWA icon
  icon-512.png       generated PWA icon
  apple-touch-icon.png generated Apple touch icon
scripts/
  check-i18n.mjs     trilingual key, array-length, and ICU placeholder parity checker
  generate-brand-assets.py deterministic yellow-and-black OG/icon generator
src/app/             globals.css, icon.svg, manifest, robots, sitemap, global-not-found
src/app/[locale]/    locale layout; home, services, pricing, calendar, about, contacts, privacy
src/components/
  layout/            SiteHeader (with mobile drawer), SiteFooter
  sections/          HeroSection, FeeCalculator, ServicesCatalog, TaxCalendarExplorer,
                     FaqAccordion, BriefBuilder, CtaBand
  theme/             ThemeScript (zero-flash bootstrap), ThemeSwitcher
  ui/                BrandMark, Icons, LocaleSwitcher, PageHero, Reveal
src/content/         office.ts (single handoff config), services.ts, calendar.ts
src/i18n/            routing.ts, request.ts, navigation.ts
src/lib/             calculator.ts, fonts.ts, jsonld.ts, seo.ts, site.ts
src/proxy.ts         Next.js 16 next-intl locale middleware
src/styles/          tokens.css, base.css, components.css
tests/               Vitest unit tests for calculator logic and domain contracts
docs/                specs, decisions, design, content, qa, ops
```

## Content & language policy

All user-facing copy is Russian, Belarusian, and English; code, comments, commits, `README.md`, `AGENTS.md`, and `docs/` are English. Russian (`messages/ru.json`) is the source catalogue, and `be.json` and `en.json` mirror its exact tree (`pnpm check:i18n`). The brand echoes the signboard directly: «Бухгалтерские услуги» (`ru`), «Бухгалтарскія паслугі» (`be`), and "Accounting Services" (`en`).

## Credits

Built as part of the **Digital Belarus** studio project («Цифровая Беларусь» / «Цыфровая Беларусь» / Digital Belarus — <https://digital-belarus.vercel.app/>) authored by **Daniel Kuzmin** (<https://kuzminklk.vercel.app/about>). Typefaces: `Oswald`, `Golos Text`, and `JetBrains Mono` (SIL Open Font License), served via `next/font/google`. Visual direction inspired by the yellow-and-black «БУХГАЛТЕРСКИЕ УСЛУГИ» storefront signboard in Volkovysk, Belarus.

## License

MIT — see [LICENSE](LICENSE).
