# EthioCV Builder

A modern CV builder for Ethiopian job seekers, migrated from Vite + React (JavaScript) to Next.js App Router + TypeScript.

## Status

The Next.js application lives at the repository root. The legacy Vite app has been removed from the working tree; its final source is preserved at tag `v0-vite` in git history. The migration preserves existing behavior, including stubs and dead controls, as documented in `MIGRATION_NOTES.md`.

What currently works:

- `/` renders the landing page. Its call-to-action buttons and placeholder links are intentionally inert for parity with the legacy app.
- `/builder` renders the four-step CV form with validation, a shared in-memory Zustand store, and live previews for the Classic, Government, and Diaspora templates. Data resets on reload; there is no persistence.
- Submitting the builder navigates to the placeholder `/payment` page without logging or sending CV data.

What is not implemented:

- No backend, persistence, accounts, payment (Chapa), PDF generation, or secure download flow exists. Payment and download routes are empty placeholders, and `/download/[token]` is an additional scaffolded dynamic placeholder.
- Supabase and Chapa are not integrated despite legacy copy mentioning them; no code reads environment variables.

## Tech Stack

- Next.js 16.5.3 (App Router)
- React 19.3.1
- TypeScript 5
- Tailwind CSS 4 via `@tailwindcss/postcss`
- Zod 4
- Zustand 5 (memory only)
- lucide-react

## Getting Started

Requires Node.js >= 20.9 (Next.js requirement).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful commands from the repository root:

```bash
npm run dev      # start the development server
npm run build    # production build
npm run start    # serve the production build
npm run lint     # ESLint
npx tsc --noEmit # TypeScript check
```

## Routes

| Route | State |
| --- | --- |
| `/` | Landing page composed of Navbar, Hero, Features, TemplateShowCase, HowItWorks, Pricing, Footer |
| `/builder` | Four-step CV form + live template preview (client component) |
| `/payment` | Empty placeholder (`<div></div>`) |
| `/download` | Empty placeholder (`<div></div>`) |
| `/download/[token]` | Scaffolded dynamic empty placeholder (`<div></div>`) |
| unmatched URLs | Empty `not-found` placeholder with HTTP 404 |

## Environment Variables

No environment variables are currently read by the application. `.env.example` documents the current state and safety rules for future variables. `.env` and `.env.*` files are ignored except `.env.example`.

When adding a backend, keep secrets in server-only variables and never use the `NEXT_PUBLIC_` prefix for secrets.

## Deployment

The app is at the repository root, so Vercel can build from the repository root with the default settings and no Root Directory override. No `vercel.json` is required.

## Migration Notes

See `MIGRATION_NOTES.md` for stage-by-stage decisions, checks, and legacy bugs intentionally preserved during the migration.
