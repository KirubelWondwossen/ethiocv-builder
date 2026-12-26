Deadline: Stage 5 complete by Friday, January 1, 2027. If missed, return to tag v0-vite.

# EthioCV Builder — Next.js Migration Notes

Running log for the Vite/React (JavaScript) → Next.js App Router (TypeScript) migration.
Branch: `migrate/nextjs` (branched from `main`; `main` must not be modified).

## Stage 1 — Scaffold (completed)

### Decisions made

- Created Next.js app in `web/` with `create-next-app@latest` (Next.js `16.5.3`, React `19.3.1`, TypeScript `5.9.3`, App Router, `src/` directory, ESLint, npm). `app/` was left untouched.
- `tsconfig.json` already has `"allowJs": true` and `"strict": true`; no change needed.
- Replaced the `create-next-app` default Tailwind `@tailwindcss/turbopack` loader + `turbopack.rules` config with the Tailwind v4 PostCSS setup from the official docs:
  - `devDependencies`: `tailwindcss@4.3.3`, `@tailwindcss/postcss@4.3.3`, `postcss@8.5.35` (removed `@tailwindcss/turbopack`).
  - `postcss.config.mjs` registers `@tailwindcss/postcss`.
  - `src/app/globals.css` imports `tailwindcss` and the ported theme.
- Simplified `next.config.ts` to an empty `NextConfig` (removed scaffold defaults `turbopack.rules`, `cacheComponents`, `partialPrefetching`) so the migration uses standard App Router behavior and non-Turbopack-specific config. PostCSS/Tailwind works under the default Next 16 dev/build pipeline.
- Ported theme tokens from `app/src/styles/theme.css` into `web/src/styles/theme.css`:
  - Static color tokens remain in `@theme`.
  - Font tokens moved to `@theme inline` so they consume the `next/font` variables while keeping the original `--font-sans` and `--font-amharic` stacks/fallbacks.
- Ported base styles from `app/src/styles/index.css` into `web/src/app/globals.css` (`body { margin: 0; }` only).
  - Intentionally did **not** port the Vite `#root` block (`text-align: center`, undefined `var(--border)`, centering) or `App.css`.
  - Removed the external Google Fonts `@import`; fonts are now loaded/self-hosted with `next/font/google`.
- Fonts in `web/src/app/layout.tsx`:
  - `Inter` (`weights: 400/500/600/700`, subset `latin`, variable `--font-inter`).
  - `Noto_Sans_Ethiopic` (`weights: 400/500/600/700`, subsets `ethiopic` + `latin`, variable `--font-noto-sans-ethiopic`).
  - Both variable classes are applied to `<html lang="en">`; stacks are exposed through the theme variables `--font-sans` and `--font-amharic`.
- Root metadata: title `EthioCV`; favicon uses the copied `/favicon.svg` (via metadata); removed scaffold `src/app/favicon.ico` and default Next/Vercel SVGs.
- Copied `app/public/` assets into `web/public/`: `favicon.svg`, `icons.svg`, `images/hero-bg1.jpg`. (`app/public/templates/` is empty and has no tracked files.)
- Route stubs created under `web/src/app/`: `/` (`page.tsx`), `/builder`, `/payment`, `/download/[token]`. Stubs are static/server pages with placeholder copy. `/download/[token]` awaits `params`.
- Stage checks run from `web/`:
  - `npm run lint` — pass.
  - `npx tsc --noEmit` — pass.
  - `npm run build` — pass (Next.js 16.5.3; 5 routes compiled; `/download/[token]` dynamic, others static).
  - `npm run dev -- --port 3100` — starts successfully; `/`, `/builder`, `/payment`, `/download/test-token-123`, and `/favicon.svg` all return HTTP 200; token placeholder renders. (Dev server stopped after verification.)
- Scaffold artifacts retained for now: `web/AGENTS.md`, `web/README.md` boilerplate, `web/.gitignore` (env ignore rules and README cleanup handled in Stage 7).

### Bugs / legacy issues noticed (NOT fixed in migration; fix after migration)

- Legacy `.env.example` at repo root is 0 bytes / documents no variables; `app/src` never reads env vars (Stage 7 will revisit `.gitignore` env rules and README).
- Legacy `app/src/styles/index.css:13-14` leaks `#root { text-align: center; border-inline: 1px solid var(--border); }` into templates (`--border` is undefined); intentionally not ported to Next global styles.
- Legacy Google Fonts `@import` in `app/src/styles/index.css:1` created an external runtime dependency; replaced by `next/font` self-hosted fonts in `web/`.
- Other known legacy UI/logic bugs (e.g. dead landing CTAs, hidden array-level validation errors, Skills input parsing, incomplete template fields, `dobEC` input missing) are recorded in `PROJECT_STATUS_REPORT.md` and will be preserved as-is during migration and listed in the final report.

### Files not yet converted (still only in `app/`, to port in Stages 2–6)

- Routing/pages: `app/src/App.jsx`, `app/src/main.jsx`, `app/src/pages/Home.jsx`, `Builder.jsx`, `Payment.jsx`, `Download.jsx`, `NotFound.jsx` (legacy router wiring replaced by Next App Router files).
- Components: all of `app/src/components/features/` (landing sections, `UserForm`, `TemplatePreview`), `app/src/components/layouts/` (`MainContainer`, `Navbar`, `MainLayoutNavbar`), `app/src/components/steps/` (7 steps), `app/src/components/templates/` (Classic, Government, Diaspora), `app/src/components/ui/` (buttons/inputs/cards/etc.).
- Logic: `app/src/schema/cvSchema.js`, `stepSchemas.js`, `app/src/store/useCvStore.js`, `app/src/utils/*`.
- Legacy styles: `app/src/styles/theme.css` and base `index.css` body rule have been ported; `#root`/`App.css` intentionally excluded.
- Legacy `app/package.json` dependencies for Zustand/Zod/lucide (and unused deps to remove in Stage 7) are not installed in `web/` yet; added in the stage that needs them.

## Stage 2 — Types foundation (not started)

## Stage 3 — Store (not started)

## Stage 4 — UI primitives and templates (not started)

## Stage 5 — Builder (not started)

## Stage 6 — Landing page and remaining routes (not started)

## Stage 7 — Cleanup and handoff (not started)
