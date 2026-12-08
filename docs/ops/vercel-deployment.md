# Vercel deployment runbook

## Project

| Field             | Value                                                  |
| ----------------- | ------------------------------------------------------ |
| Repository        | <https://github.com/kuzminklk/accounting-volkovysk>    |
| Vercel project    | `accounting-volkovysk`                                 |
| Team / scope      | `kuzminklk-projects` (`team_eKHdlzyIpIXyna81thEhuUi0`) |
| Framework         | Next.js 16 (auto-detected)                             |
| Production branch | `main`                                                 |
| Production domain | <https://accounting-volkovysk.vercel.app>              |

## Required configuration

- **Root Directory**: `./` (standalone repository root; note that inside the parent `kuzminklk/artificial-intelligence` workspace the directory sits at `web/legal-consultation`).
- **Build Command**: `pnpm build` (auto-detected).
- **Install Command**: `pnpm install` (auto-detected from `pnpm-lock.yaml` and `"packageManager": "pnpm@11.2.2"`).
- **Output Directory**: `.next` (default).
- **Node.js Version**: `24.x`.
- **Environment Variables**: None required for local builds; `NEXT_PUBLIC_SITE_URL` may be pinned to the canonical production domain in Vercel settings (otherwise `VERCEL_PROJECT_PRODUCTION_URL` is resolved automatically at build time).
- `pnpm-workspace.yaml` sets `verifyDepsBeforeRun: false` and disables unnecessary optional native build scripts (`sharp`, `@swc/core`, `@parcel/watcher`) so pnpm 11 installs cleanly on Vercel.

## Deploy & rollback

1. Push verified commits to `origin main` (`git push origin main`).
2. Connected Git integration builds and promotes production automatically (or trigger via Composio `VERCEL_CREATE_NEW_DEPLOYMENT` referencing `main` and the numeric GitHub `repoId`).
3. Verify `READY` status and HTTP `200` responses on `/ru`, `/be`, `/en`, `/ru/services`, `/ru/pricing`, `/ru/calendar`, `/ru/about`, `/ru/contacts`, and `/sitemap.xml`.
4. To roll back, promote a previous `READY` deployment in the Vercel dashboard or re-deploy a prior commit SHA on `main`.
