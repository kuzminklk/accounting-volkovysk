# ADR 0001 — Next.js 16 static architecture, next-intl 4, and zero-backend flow

## Context

The website serves a local accounting practice in Volkovysk with trilingual (`ru`, `be`, `en`) content, interactive client utilities (BYN fee calculator, tax calendar filter, consultation brief builder), high SEO visibility, and minimal maintenance cost for a small Belarusian business.

## Decision

1. **Next.js 16 App Router + static prerendering (`generateStaticParams`)**: All 21 localized pages (`7 routes × 3 locales`) plus metadata endpoints (`sitemap.xml`, `robots.txt`, `manifest.webmanifest`, `icon.svg`, `global-not-found`) prerender to static output at build time.
2. **`next-intl` 4 with `src/proxy.ts`**: Locale routing uses `localePrefix: 'always'`, `defaultLocale: 'ru'`, and `localeCookie: false` so language state lives purely in the URL without setting cookies.
3. **Zero-backend consultation handoff**: Instead of operating a form backend, database, or spam-filter pipeline, the consultation brief builder constructs a structured inquiry in the browser and hands it off via Clipboard API, Telegram URL, or `mailto:`.
4. **Strict i18n contract (`scripts/check-i18n.mjs`)**: Automated CI/local verification asserts 100% leaf-key, array-length, and ICU placeholder parity across `messages/ru.json`, `messages/be.json`, and `messages/en.json`.

## Consequences

- Near-instant page loads on Vercel's edge CDN with zero serverless cold starts or operational maintenance.
- Zero GDPR / Belarus personal-data backend storage liability on the brochure site.
- Any component reading `useSearchParams()` must remain wrapped in `<Suspense>` to preserve static generation.
