# AGENTS.md

## Goal

Maintain and extend «Бухгалтерские услуги» («Бухгалтарскія паслугі» / Accounting Services) — a statically prerendered trilingual (`ru`, `be`, `en`) website for an accounting and tax advisory practice in Volkovysk, Grodno Region, Belarus. The site covers seven localized routes (`Home`, `Services`, `Pricing`, `Calendar`, `About`, `Contacts`, `Privacy`), an interactive BYN monthly fee estimator, a filterable Belarusian statutory tax calendar, and a client-side consultation brief builder. No backend, cookies, analytics, or customer data storage.

## Stack

- Next.js 16 App Router (Turbopack), React 19, TypeScript strict.
- `next-intl` 4 (`localePrefix: 'always'`, default locale `ru`, Next.js 16 middleware at `src/proxy.ts`).
- Hand-written CSS Modules and CSS custom properties (`src/styles/tokens.css`). No Tailwind, no UI component library.
- Typography via `next/font/google`: `Oswald` (condensed signboard display), `Golos Text` (body/UI), `JetBrains Mono` (tabular metrics, dates, ledger labels) with `latin`, `cyrillic`, and `cyrillic-ext` subsets.
- Deterministic Python Pillow asset generator (`scripts/generate-brand-assets.py`) for PNG app icons and per-locale 1200×630 Open Graph cards.
- Vitest for pure logic and content contracts; custom `scripts/check-i18n.mjs` for trilingual parity.
- Deployment: Vercel (project `accounting-volkovysk`, team `kuzminklk-projects`).

## Commands

```bash
pnpm dev             # local dev server (redirects / → detected locale or /ru)
pnpm build           # production build for all three locales (27 static routes)
pnpm start           # serve the production build
pnpm typecheck       # tsc --noEmit
pnpm lint            # eslint .
pnpm check:i18n      # verify key, array-length, and placeholder parity across ru/be/en
pnpm test            # vitest run
pnpm check           # typecheck + lint + check:i18n + test
pnpm format          # prettier --write .
pnpm format:check    # prettier --check .
python3 scripts/generate-brand-assets.py  # regenerate PNG icons and localized OG cards
```

## Conventions

**Language policy.** User-facing copy is Russian, Belarusian, and English. Code, comments, commit messages, `README.md`, `AGENTS.md`, and all files under `docs/` are English. Russian (`messages/ru.json`) is the source catalogue; `messages/be.json` and `messages/en.json` mirror its exact tree. Never mention AI agents or model names inside user-facing copy, message catalogues, or application code.

**Content belongs in `messages/` and `src/content/`.** Do not hardcode user-facing copy in components. Editable business-specific details (phone, email, Telegram, Viber, street address, UNP, coordinates, `isDemoHandoff`) live exclusively in `src/content/office.ts` so client handoff requires editing one file.

**Structure and styling.** Keep one component per file with a co-located `.module.css` file. Compose shared primitives from `src/styles/components.css` (`.btn`, `.panel`, `.tag`, `.field`, `.display`, `.mono`, `.tabular`, `.kicker`, `.signal-stripe`, `.ledger-grid`, `.container`, `.section`). Reference semantic CSS variables from `src/styles/tokens.css` rather than raw hex codes.

**Design rules — Signal Ledger (Yellow & Black).**

- Core palette: vivid signal yellow (`--yellow: #ffd100`), carbon black (`--black: #0b0b0c`), warm ledger paper (`--paper: #f6f3ea`), and charcoal (`--charcoal: #141417`) across Signal Daylight (`data-theme="light"`) and Night Vault (`data-theme="dark"`). **No uncoordinated accent hues, gradients, soft blobs, or SaaS shadows.**
- Sharp `0–2px` architectural corners, `2px` solid structural rules, and hard offset architectural block shadows (`3px–8px 0`).
- Hero signboard typography uses CSS container queries (`container-type: inline-size` on `.signboard` + `clamp(1.85rem, 11.1cqi, 5.15rem)`) so long Cyrillic words (`БУХГАЛТЕРСКИЕ`, `БУХГАЛТАРСКІЯ`) scale smoothly without overflowing on desktop or clipping on 390px mobile viewports.
- Keep `.display` `line-height >= 1.14` so Cyrillic diacritics (`Ё`, `Й`, `Ў`) never touch adjacent lines. Keep header navigation links `white-space: nowrap`.
- Avoid `transition: background-color, color` on `body` so theme toggles snap instantaneously with zero contrast ghosting.

**Next.js 16 specifics.**

- Use `src/proxy.ts` (not `src/middleware.ts`) for `next-intl` locale routing.
- Keep `experimental.globalNotFound: true` in `next.config.ts` and `dynamicParams = false` in `src/app/[locale]/layout.tsx`; unmatched routes render `src/app/global-not-found.tsx`.
- Wrap any client component calling `useSearchParams()` (such as `BriefBuilder`) in `<Suspense>` so static prerendering succeeds cleanly.

**Accessibility.** Semantic landmarks, one `h1` per page, skip link preserved, visible yellow+black focus rings, WCAG AA/AAA contrast in both light and dark modes, `aria-live="polite"` on clipboard copy and calculator output, `aria-pressed` on filter/option toggles, `Escape` closes the mobile drawer, and `prefers-reduced-motion` disables transitions and marquee animation.

**Security and privacy.** Zero cookies, zero analytics, zero third-party scripts, zero server storage. Language lives in the URL; theme preference (`av-theme`) lives only in browser `localStorage`; calculator and brief builder execute 100% client-side. Never commit `.env*`, `.vercel/`, or deployment credentials.

**Git.** Commit work in **atomic, revertible English commits** (for example: scaffold, domain & i18n, UI & pages, QA fixes, documentation). Every commit must leave the repo passing `pnpm check` and `pnpm build`. Do not commit `.next`, `node_modules`, `.env*`, `.vercel`, or `.cache`.

**Commit trailers.** Every commit authored by an AI agent must end with two Git trailers after a blank line:

```text
Agent: <harness name>
Model: <model id>
```

For this session:

```bash
git commit -m "type(scope): summary" \
  --trailer "Agent: Antigravity" \
  --trailer "Model: Gemini 4 Neon (Extra High)"
```

Trailers are the final block of the commit message; never place anything after them. Do not duplicate trailers when amending. Human-authored commits may omit trailers, and agents must not add trailers on behalf of human authors.

## Documentation map

- `docs/specs` — feature specifications and acceptance criteria.
- `docs/decisions` — architecture decision records.
- `docs/design` — Signal Ledger visual language, palette, typography, and asset pipeline.
- `docs/content` — client handoff checklist, translation policy, and Belarusian/Russian/English accounting glossary.
- `docs/qa` — launch verification report and verified screenshots.
- `docs/ops` — GitHub & Vercel deployment runbook.
