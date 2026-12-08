# Site structure and feature specification

## Audience and purpose

Local business owners, sole proprietors (ИП / ІП), and directors of LLCs and unitary enterprises (ООО, ЧУП / ТАА, ПУП) in Volkovysk, Volkovysk District, and Grodno Region, Belarus, seeking dependable outsourced accounting, tax compliance, payroll/FSZN reporting, or historical ledger restoration.

## Route map

All content routes live under `/{locale}` (`ru` default, `be`, `en`) and are statically pre-rendered at build time:

| Route                | Purpose                                                                                                                                                      |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/{locale}`          | Flagship landing page with signboard hero, spec card, ticker, pillars, 6 services, 4-step process, BYN calculator, 4 local sectors, 6-item FAQ, and CTA band |
| `/{locale}/services` | Filterable service directory (`all`, `bookkeeping`, `taxes`, `payroll`, `audit`) + daily Belarusian reporting software stack                                 |
| `/{locale}/pricing`  | Four indicative BYN packages (`zero`, `ip`, `usn`, `osn`), embedded BYN calculator, and contractual guarantees                                               |
| `/{locale}/calendar` | Filterable Belarus statutory deadline reference (`all`, `ip`, `usn`, `osn`, `payroll`) covering IMNS, FSZN, `vat.gov.by`, Belgosstrakh, and Belstat          |
| `/{locale}/about`    | Practice rationale, four operating principles, and client-handoff readiness statement                                                                        |
| `/{locale}/contacts` | Volkovysk office details card + client-side consultation brief builder with URL query pre-fill                                                               |
| `/{locale}/privacy`  | Zero-cookie, zero-tracker, client-side privacy and commercial secrecy notice                                                                                 |

## Interactive tools and acceptance criteria

### 1. BYN Accounting Fee Calculator (`FeeCalculator`)

- Supports four business entity tiers: `zero` (110 BYN base), `ip` (170 BYN base), `usn` (340 BYN base), `osn` (490 BYN base).
- Document tiers (`up20`, `21to60`, `61to150`, `150plus`) and employee headcount (`0..30`, `28 BYN/employee`) disable automatically under `zero` reporting.
- Optional add-ons: VAT & ESChF (`+130 BYN/mo`), EAEU Foreign Trade (`+160 BYN/mo`), Full HR (`+85 BYN/mo`), and one-time Historical Ledger Restoration (`+290 BYN` one-time, available even under `zero`).
- Displays a clean rounded `min — max` monthly BYN range (+15% upper buffer) and itemized breakdown inside an `aria-live="polite"` receipt panel.
- Clicking the handoff CTA navigates to `/{locale}/contacts?entity=...&estimate=...`.

### 2. Filterable Services & Belarus Tax Calendar (`ServicesCatalog`, `TaxCalendarExplorer`)

- Category/entity filter buttons expose `aria-pressed` state and filter cards instantaneously without network requests.
- Each service card links directly to `/{locale}/contacts?service=<id>`.

### 3. Client-side Consultation Brief Builder (`BriefBuilder`)

- Wrapped in `<Suspense>` for static rendering compatibility with `useSearchParams()`.
- Hydrates `entity`, `service`, and `estimate` query parameters cleanly and allows clearing an attached estimate.
- Renders a live monospace message preview localized to the active language (`ru`, `be`, `en`).
- Supports clipboard copy (with screen-reader `role="status"` confirmation), pre-filled Telegram handoff, and `mailto:` handoff.
