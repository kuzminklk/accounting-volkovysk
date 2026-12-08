# Vercel deployment runbook

## Project

| Field             | Value                                                                       |
| ----------------- | --------------------------------------------------------------------------- |
| Repository        | <https://github.com/kuzminklk/accounting-volkovysk> (`repoId` `1489067198`) |
| Vercel project    | `accounting-volkovysk`                                                      |
| Project ID        | `prj_pUKyR93fY2ZRPA5AcJ1lFWh3X7RC`                                          |
| Team / scope      | `kuzminklk-projects` (`team_eKHdlzyIpIXyna81thEhuUi0`)                      |
| Framework         | Next.js 16 (auto-detected)                                                  |
| Production branch | `main`                                                                      |
| Production domain | <https://accounting-volkovysk.vercel.app>                                   |

The project was created via the Composio **Vercel** MCP toolkit (`VERCEL_CREATE_PROJECT2`) and connected directly to `kuzminklk/accounting-volkovysk`.

## Deployment history

| Date       | Deployment                         | Result                                                                                                                                                                                                |
| ---------- | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-09 | `dpl_J8DpLCyhZ4NtGnJ5RKwpXaxp6woM` | Initial production `READY`, aliased to <https://accounting-volkovysk.vercel.app>; verified HTTP `200` across `/ru`, `/be`, `/en`, all subpages, `/sitemap.xml`, `/robots.txt`, and localized OG cards |

## Required configuration

- **Root Directory**: `./` (standalone repository root; inside the parent `kuzminklk/artificial-intelligence` workspace the directory sits at `web/legal-consultation`).
- **Build Command**: `pnpm build` (auto-detected).
- **Install Command**: `pnpm install` (auto-detected from `pnpm-lock.yaml` and `"packageManager": "pnpm@11.2.2"`).
- **Output Directory**: `.next` (default).
- **Node.js Version**: `24.x` / `26.x`.
- **Environment Variables**: None required — `VERCEL_PROJECT_PRODUCTION_URL` resolves to `accounting-volkovysk.vercel.app` automatically at build time. Pin `NEXT_PUBLIC_SITE_URL` if moving to a custom `.by` domain.
- `pnpm-workspace.yaml` sets `verifyDepsBeforeRun: false` and disables unnecessary optional native build scripts (`sharp`, `@swc/core`, `@parcel/watcher`) so pnpm 11 installs cleanly on Vercel.

## Deploy & rollback

1. Push verified commits to `origin main` (`git push origin main`).
2. Connected Git integration builds and promotes production automatically (or trigger manually via Composio `VERCEL_CREATE_NEW_DEPLOYMENT` for `prj_pUKyR93fY2ZRPA5AcJ1lFWh3X7RC` with `gitSource: { type: "github", repoId: "1489067198", ref: "main" }` and `target: "production"`).
3. Poll `VERCEL_GET_DEPLOYMENT` until `readyState` is `READY` and verify HTTP `200` responses on `/ru`, `/be`, `/en`, subpages, and `/sitemap.xml`.
4. To roll back, list deployments via `VERCEL_GET_DEPLOYMENTS` for `prj_pUKyR93fY2ZRPA5AcJ1lFWh3X7RC` and promote or re-deploy the last known-good `READY` deployment or commit SHA.
