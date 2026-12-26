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
- Logic: `app/src/schema/*` and template helpers (`getFullName`, `isBlank`, `hasEntries`, `joinNonBlank`, `EmptyNote`) ported in Stage 2; `app/src/store/useCvStore.js` and remaining utils (`stepLabels`, `getPath`, `setPath`) still in `app/`.
- Legacy styles: `app/src/styles/theme.css` and base `index.css` body rule have been ported; `#root`/`App.css` intentionally excluded.
- Legacy `app/package.json` dependencies for Zustand/Zod/lucide (and unused deps to remove in Stage 7) are not installed in `web/` yet; added in the stage that needs them.

## Stage 2 — Types foundation (completed)

### Decisions made

- Added `zod@^4.4.3` to `web/package.json` (installed `4.4.3`, matching `app/node_modules/zod`).
- Ported `app/src/schema/cvSchema.js` to `web/src/schema/cvSchema.ts`: same schemas, field order, validation messages, comments, and default export.
- Exported inferred types from `web/src/schema/cvSchema.ts`: `Personal`, `EducationEntry`, `ExperienceEntry`, `LanguageEntry`, `ReferenceEntry`, `Skills`, `TemplateKey`, `CV`; also exported helper `CVData = Omit<CV, "templateKey" | "language">` for the store/step payload.
- **Removed the unused duplicate 7-step `stepSchemas` export** from the `cvSchema` port (legacy `app/src/schema/cvSchema.js:84-92`). Kept only the 4-step `stepSchemas` export in `web/src/schema/stepSchemas.ts` — the one actually imported by `UserForm.jsx`.
- Ported `app/src/schema/stepSchemas.js` to `web/src/schema/stepSchemas.ts`: `stepSchemas` tuple (4 steps) and typed `getStepData(pos, data)` accepting `CVData`.
- Ported template helpers to TypeScript with same runtime behavior/copy/classes:
  - `web/src/utils/getFullName.ts` — accepts `Pick<Personal, "firstName" | "middleName" | "lastName">`.
  - `web/src/utils/isBlank.ts` — `value: unknown`.
  - `web/src/utils/hasEntries.ts` — generic `readonly T[] | null | undefined`.
  - `web/src/utils/joinNonBlank.ts` — `readonly (string | number | null | undefined)[]`, default separator `" · "`.
  - `web/src/utils/EmptyNote.tsx` — `children: ReactNode`.
- Checks: `npx tsc --noEmit` pass; `npm run lint` pass.

### Bugs noticed (preserved, not fixed)

- `app/src/schema/cvSchema.js:68-71` — `objective` is `.min(10).optional()`, so the initial empty string `""` still fails validation and the field is effectively required.
- `app/src/schema/cvSchema.js:16` — `age` uses `z.coerce.number().int().positive().optional()`, so clearing the input (`""`) coerces to `0` and fails.
- `app/src/components/features/UserForm.jsx:34-39` + `Education.jsx:22-35` / `Language.jsx:19-32` — for empty arrays, `format()` puts the `min(1)` error on `_errors`, while the step components only render numeric entry errors, so Next/Submit silently does nothing.
- `app/src/utils/isBlank.jsx` / `joinNonBlank.jsx` — whitespace-only strings are not treated as blank, and parts are not trimmed.
- `app/src/components/templates/{ClassicTemplate,GovernmentTemplate,DiasporaTemplate}.jsx` — fallback `sampleCV` uses `personal.fullName`, but `getFullName` reads `firstName`/`middleName`/`lastName`.

### Still only in `app/` (not yet converted)

- Components: `components/ui/*`, `components/templates/*`, `components/steps/*`, `components/features/*`, `components/layouts/*`.
- Store: `app/src/store/useCvStore.js` (Stage 3).
- Remaining utils: `stepLabels.jsx`, `getPath.jsx`, `setPath.jsx`.
- Pages/router: `App.jsx`, `main.jsx`, `pages/*`.

## Stage 3 — Store (completed)

### Decisions made

- Added `zustand@^5.0.14` to `web/package.json` (installed `5.0.14`, matching `app/`).
- Ported `app/src/store/useCvStore.js` to `web/src/store/useCvStore.ts` with the same state shape, initial values, action names, update semantics, and named + default exports.
- Typed store state/actions from schema-inferred types: `data: CVData`, `templateKey: TemplateKey`, `language: CV["language"]`, `setTemplate(TemplateKey)`, `setLanguage("en" | "am")`, `updatePersonal(Partial<Personal>)`, `updateSkills(Partial<Skills>)`, `getFullData(): CV`.
- Made array helpers type-safe for exactly the four entry fields (`education`, `experience`, `languages`, `references`) by mapping each key to its entry type (`CVData[K][number]`):
  - `addEntry<K extends EntryField>(field: K, entry: EntryTypes[K])`
  - `updateEntry<K extends EntryField>(field: K, index: number, partial: Partial<EntryTypes[K]>)`
  - `removeEntry<K extends EntryField>(field: K, index: number)`
- Runtime behavior unchanged; private generic helpers centralize the type casts needed for computed keys.
- Did **not** add persistence.
- Checks: `npx tsc --noEmit` pass; `npm run lint` pass.

### Bugs / migration caveats noticed (preserved, not fixed)

- `app/src/store/useCvStore.js:104-110` — `reset()` reuses the same `initialData` object reference for `data`; preserved in `web/src/store/useCvStore.ts`.
- `app/src/store/useCvStore.js:27-35,40,48-55` — seven-step `steps` list, `currentStep`, and `nextStep`/`prevStep`/`goToStep` are unused; the builder uses a local four-step `pos`, and the store keeps the seven-step navigation shape untouched.
- `app/src/store/useCvStore.js:1` — store is memory-only; no persistence was added (deferred product decision).
- TypeScript-only caveat to handle in Stage 5: legacy step inputs write raw `e.target.value` strings into schema-typed fields (e.g. `age` is `number`, language levels are enums, new language entries start with `""`); keeping runtime parity will require explicit casts/typing in those step components without changing behavior.

### Still only in `app/` (not yet converted)

- Components: `components/ui/*`, `components/templates/*`, `components/steps/*`, `components/features/*`, `components/layouts/*`.
- Remaining utils: `stepLabels.jsx`, `getPath.jsx`, `setPath.jsx`.
- Pages/router: `App.jsx`, `main.jsx`, `pages/*`.

## Stage 4 — UI primitives and templates (completed)

### Decisions made

- Added `lucide-react@^1.23.0` (`1.23.0` installed, matching `app/`).
- Ported `web/src/utils/stepLabels.ts` (needed by `StepProgress`, reused by `UserForm` in Stage 5).
- Ported all 12 `app/src/components/ui/*` files to typed `web/src/components/ui/*.tsx`, preserving markup, class strings, copy, and the legacy `CalssicTemplatePlaceholder` filename typo:
  - `Button`, `LabelInput`, `NextPrevButton`, `Section`, `SectionHeader`, `StepProgress`
  - `Logo`, `NavBtns`, `TemplateCards`
  - `CalssicTemplatePlaceholder`, `DiasporaTemplatePlaceholder`, `GovtTemplatePlaceholder` (hyphenated SVG attrs converted to React camelCase; rendered HTML identical)
- `LabelInput` is typed with a discriminated `LabelInputProps` union for input / textarea / select and spreads their native element attributes; behavior/rendering precedence stays unchanged (`select` wins over `textarea`, otherwise `<input>`).
- Replaced legacy `react-router-dom` `Link`/`to` with `next/link`/`href` in `Logo` and `NavBtnsLink`; `react-router-dom` is not installed. `Logo`'s `link` prop is optional with default `"/"` (Footer's legacy `<Logo />` / undefined `to` resolved to `/` on the home page).
- Replaced `react-router-dom`-only routing with `next/link`; `NavBtns` stays a plain anchor as in the legacy source.
- Added `"use client"` to all ported UI and template component modules; layouts/static pages remain server components.
- Ported all three templates to typed `web/src/components/templates/*.tsx` (`ClassicTemplate`, `GovernmentTemplate`, `DiasporaTemplate`), preserving `@container` / `@sm` / `@md` / `@lg` container-query classes, all utility classes, copy, and the legacy default `sampleCV` fallback objects.
  - Template prop is typed `{ data?: CVData }`. Legacy `sampleCV` objects were kept verbatim and cast `as unknown as CVData` because they predate the schema types (see bugs below); this preserves fallback rendering exactly.
- Checks run from `web/`: `npx tsc --noEmit` pass; `npm run lint` pass; `npm run build` pass (Next.js 16.5.3, 5 routes, same route table as Stage 1).
- Rendered `renderToStaticMarkup` of every ported UI primitive and all three templates (default fallback and sample data) in legacy vs Next ports: identical HTML after normalizing CRLF/LF class whitespace. React 19's legacy warning for spreading `key` in `TemplateCards` is avoided by passing `key` directly.

### Bugs / legacy issues noticed (NOT fixed in migration; fix after migration)

- `ClassicTemplate.jsx`, `GovernmentTemplate.jsx`, `DiasporaTemplate.jsx` — default `sampleCV.personal` uses `fullName` instead of `firstName`/`middleName`/`lastName`, while `getFullName` reads the schema fields, so the fallback preview shows placeholder copy ("Your Name") rather than the sample name. Preserved.
- `ClassicTemplate.jsx` sample `languages` use `"Professional"` / `"Conversational"` (not valid `LanguageEntry` enum values) and omit `reading`/`writing`; Government sample language values (`Excellent`, `Very Good`, `Good`, `Fair`) are also outside the enum. Kept via type assertion; no validation/runtime change.
- `Section.jsx` / `SectionHeader.jsx` append literal `"undefined"` to `class` when `className` is omitted (legacy call sites such as `HowItWorks`/`Pricing`/`TemplateShowcase` omit it). Preserved exactly.
- `TemplateCards.jsx` — `TemplatesSection` card buttons still have a no-op `onSelect` (dead CTA); preserved.
- `Logo.jsx` legacy `Link to={undefined}` had no explicit fallback; `web` uses `link = "/"` to keep Footer/home behavior while satisfying `next/link`'s required `href`.

### Still only in `app/` (not yet converted)

- Steps/features: `app/src/components/steps/*` (7 steps), `app/src/components/features/*` (`UserForm`, `TemplatePreview`, landing sections), `app/src/components/layouts/*` (`MainContainer`, `Navbar`, `MainLayoutNavbar`).
- Remaining utils: `app/src/utils/getPath.jsx`, `app/src/utils/setPath.jsx` (only used by the legacy Builder local `formData`/`field`/`handleChange` that Stage 5 deletes; intentionally not ported).
- Pages/router: `app/src/App.jsx`, `app/src/main.jsx`, `app/src/pages/*`.

## Stage 5 — Builder (completed)

### Decisions made

- Replaced the `web/src/app/builder/page.tsx` scaffold with the client Builder page (`"use client"`, local `pos` state, existing `MainContainer`/`MainLayoutNavbar` header and two-column layout preserved).
- `handleSubmit` now only calls `router.push("/payment")` via `next/navigation`'s `useRouter`; removed the legacy `console.log("Submitting CV data", formData)`. No data is passed to `/payment` (the route is still the Stage 1 placeholder).
- Deleted the legacy unused local builder form state/helpers: `initialFormData`, `formData`/`setFormData`, `handleChange`, `field`, and the unused `field` prop passed to `UserForm`/redundant `templateKey` prop passed to `TemplatePreview`. The store is the single source of form state, as in the legacy step components.
- Ported and typed the remaining builder modules with `"use client"`:
  - `web/src/components/layouts/MainContainer.tsx` (pure wrapper layout)
  - `web/src/components/layouts/MainLayoutNavbar.tsx` (template dropdown via store; `e.target.value as TemplateKey` is type-only — fixed options make the value valid at runtime)
  - `web/src/components/features/UserForm.tsx` (4-step validation: `flatten()` for step 0, `format()` for steps 1–3; resetting `attempted` and calling `onSubmit` unchanged)
  - `web/src/components/features/TemplatePreview.tsx` (store `templateKey`/`data`, `open` toggle, default `ClassicTemplate`, templates typed via `Record<TemplateKey, ComponentType<{ data?: CVData }>>`)
  - `web/src/components/steps/{PersonalInfo,Objective,Education,Experience,Skills,Language,Reference}.tsx`
- Added `web/src/schema/formErrors.ts` with structural subsets of Zod's `flatten()`/`format()` error shapes used by the step components. `UserForm` casts the union of `flatten().fieldErrors`/`format()` to the combined `StepErrors` type once (type-only; runtime validation/error extraction unchanged).
- Preserved legacy raw-string writes into typed store fields (e.g. `age`, `sex`, `maritalStatus`, language levels) and the raw `""` new-language entry via type assertions; no runtime coercion/validation/normalization was added. Step `onChange` handlers accept a union change event covering input/textarea/select without changing emitted events or `LabelInput` behavior.
- Step markup/classes/comments/copy/event behavior preserved verbatim (including `Skills`' per-keystroke comma parsing, add/remove buttons, error display gating behind `attempted`, and `NextPrevButton` behavior).
- Kept `getPath`/`setPath` unported: their only remaining use was the deleted legacy Builder local form state.

### Checks

- From `web/`: `npx tsc --noEmit` pass; `npm run lint` pass; `npm run build` pass (Next.js 16.5.3; same 5-route table as Stage 1).
- Legacy vs Next `renderToStaticMarkup` parity: all 7 steps (empty/filled states ± errors), `UserForm` at pos 0–3, `TemplatePreview` + `MainLayoutNavbar` + `MainContainer` across all 3 templates, and the Builder page — identical HTML after CRLF normalization.
- Headless Chrome end-to-end test against `next start -p 3100` (27 checks passed): empty step 0 blocks Next and shows validation errors; filled all 4 steps and verified live preview updates; switched Classic → Government → Diaspora → Classic and verified form data survives each switch while the preview updates; navigated Previous back through steps 3 → 2 → 1 → 0 and verified values remain in the store/inputs; advanced through all 4 steps again; clicked Submit and verified navigation to `/payment`; zero console messages/errors/uncaught exceptions, and no legacy submit `console.log`.

### Bugs / legacy issues noticed (NOT fixed in migration; fix after migration)

- `app/src/pages/Builder.jsx:61-65` — `handleSubmit` only logged stale local `formData` (not the store); per Stage 5 instruction it was changed to navigate only to `/payment` with no `console.log`. `/payment` remains a placeholder and no CV payload is passed (backend/PDF remains absent).
- `app/src/components/features/UserForm.jsx:50-58` — Submit validates only the current step (`pos === 3` in practice), not all four steps. Preserved.
- Array-level validation errors (`_errors` from `format()`/`flatten()`, e.g. empty education/languages) are still not rendered by the step components. Preserved (already noted in Stage 2).
- `PersonalInfo.jsx` has no input for `personal.dobEC` (Government template renders "Date of birth (E.C.)" from it), and its `dateOfBirth` field maps to the ISO date field. Preserved (matches `PROJECT_STATUS_REPORT.md`).
- `Skills.jsx` splits on commas and trims/filters on every keystroke and writes raw strings into enum-typed language fields elsewhere; no behavior change made.
- `TemplatePreview.jsx` ignores its legacy `templateKey` prop (reads the store); the redundant prop was removed from Builder. Its render guard `(open || typeof window === "undefined")` is preserved as-is.

### Still only in `app/` (not yet converted)

- Landing components: `app/src/components/features/{Hero,Features,HowItWorks,TemplateShowCase,Pricing,Footer}.jsx`, `app/src/components/layouts/Navbar.jsx`.
- Pages/router: `app/src/pages/{Home,Payment,Download,NotFound}.jsx`, `app/src/App.jsx`, `app/src/main.jsx`.
- Remaining utils intentionally not ported: `app/src/utils/getPath.jsx`, `app/src/utils/setPath.jsx`.
- Builder components are now all ported to `web/src/components/{layouts,features,steps,ui,templates}/` and `web/src/app/builder/page.tsx`.

## Stage 6 — Landing page and remaining routes (completed)

### Decisions made

- Ported all landing-page components to typed client components (`"use client"`), preserving markup, classes, copy, comments, icons, and behavior:
  - `web/src/components/layouts/Navbar.tsx` — `useState` mobile menu toggle (`aria-expanded`/`aria-label`/`aria-controls`/`#mobile-nav`), desktop and mobile link lists unchanged; `NavBtns` remains a plain anchor for in-page hash links as decided in Stage 4.
  - `web/src/components/features/{Hero,Features,TemplateShowCase,HowItWorks,Pricing,Footer}.tsx` (legacy `Footer.jsx` lived under `features/`, so it was kept there).
- Replaced the Stage 1 root placeholder with `web/src/app/page.tsx` (server component page composing `MainContainer`, sticky `Navbar` header, `Hero`, `Features`, `TemplateShowCase`, `HowItWorks`, `Pricing`, and `Footer` in the same order/classes as legacy `Home.jsx`).
- Converted the remaining raw anchors to `next/link`:
  - `Footer` links (`/`, `/builder`, `#templates`, `#pricing`, `#faq`, `/contact`, `/privacy`, `/terms`) now use `<Link href=...>` with identical classes/text.
  - `Navbar` placeholder links (`Build CV` → `#signup`, mobile `Sign in` → `#login`, mobile `Build CV` → `#signup`) use `<Link>`; the commented-out Sign in anchor was kept as a comment.
  - `NavBtns` / `Logo` link handling unchanged from Stage 4 (`Logo` already `next/link`).
- Converted the Hero visual image to `next/image`:
  - Replaced `<div className="absolute inset-0 bg-[url('/images/hero-bg1.jpg')] bg-cover bg-center" />` with `<Image src="/images/hero-bg1.jpg" alt="" fill sizes="(min-width: 768px) 50vw, 100vw" loading="eager" className="object-cover" />` inside the same `relative ... rounded-3xl overflow-hidden` panel. The blur/fade overlay divs and inline mask styles are unchanged. `alt=""` matches the decorative role of the legacy CSS background; `loading="eager"` avoids changing above-the-fold load behavior (used `loading` instead of Next 16's deprecated `priority` prop).
- Kept all landing CTAs dead, as in legacy:
  - `Hero` “Build your CV” and `Pricing` “Create my CV” remain `type="button"` buttons with no handlers.
  - `TemplateCards` “Use ...” buttons remain the no-op `onSelect` placeholder.
  - `Navbar` “Build CV” / “Sign in” still point only to placeholder hashes.
- Ported remaining routes/pages:
  - `web/src/app/payment/page.tsx` — now returns legacy `Payment.jsx` empty `<div></div>` (replaces Stage 1 placeholder).
  - `web/src/app/download/page.tsx` — returns legacy `Download.jsx` empty `<div></div>` (restores the legacy `/download` path).
  - `web/src/app/download/[token]/page.tsx` — also changed from the Stage 1 placeholder copy to the same empty `<div></div>`; retained the scaffolded dynamic route (see caveat below).
  - `web/src/app/not-found.tsx` — returns legacy `NotFound.jsx` empty `<div></div>`; used by Next for unmatched routes.
  - `payment`, `download`, and `not-found` are server components.

### Checks

- From `web/`: `npx tsc --noEmit` pass; `npm run lint` pass; `npm run build` pass (Next.js 16.5.3; routes: `/` static, `/_not-found` static, `/builder` static, `/payment` static, `/download` static, `/download/[token]` dynamic).
- Legacy vs Next `renderToStaticMarkup` parity:
  - `Features`, `HowItWorks`, `TemplateShowCase`, `Pricing`, `Navbar`, `Payment`, `NotFound` — identical HTML.
  - `Footer` — identical except the already-logged Stage 4 behavior where `Logo` now defaults `link="/"` (legacy `<Logo />` rendered an anchor with no `href`).
  - `Hero` — identical except the CSS background `<div>` is now a `next/image` `<img className="object-cover">` inside the same container (and Next emits its preload/link markup).
- Headless Chrome end-to-end test against the production server (`51` checks passed):
  - Home renders all 5 sections in order with legacy copy; Hero image loads through `/_next/image` for `/images/hero-bg1.jpg` with `object-fit: cover`, absolute fill matching the container, decorative empty alt, and overflow-hidden parent.
  - Navbar/Footer link hrefs match legacy; dead Hero/Pricing/Template-card/navbar CTAs remain inert; hash navigation works.
  - Footer `Builder` link client-navigates to `/builder`; footer `Contact` reaches the blank not-found route.
  - Mobile viewport (`390x844`): menu button opens/closes the panel, `aria-*` states and links match, and clicking a nav link closes the panel and updates the hash.
  - `/payment`, `/download`, `/download/test-token-123`, and `/does-not-exist` (HTTP 404) each render a single empty page div with no visible text; no console errors or uncaught exceptions on any checked route.
  - `/builder` still renders step 0 and shows validation errors; zero console errors/exception logs throughout.

### Bugs / legacy issues noticed (NOT fixed in migration; fix after migration)

- `Hero.jsx:23-25`, `Pricing.jsx:51-59`, `TemplateCards.jsx:100-102`, `Navbar.jsx:40-45,92-104` — all primary landing/nav CTAs are still dead (no handlers/routes; `#signup`/`#login` have no targets). Preserved; not wired during migration.
- `Footer.jsx:17-27` — `#faq` has no matching element, `/contact`, `/privacy`, `/terms` have no legacy routes; these remain dead links (now landing on the blank Next not-found page). Preserved.
- `NotFound.jsx:1-5` was never imported and `App.jsx:9-15` had no `*` route; adding `app/not-found.tsx` per the migration requirements makes unknown URLs explicitly render the legacy empty markup. Next also returns HTTP `404` (legacy SPA returned 200 with blank content), and Next's not-found must exist as a route boundary. Noted as an intentional framework-level difference.
- `Payment.jsx:1-5`, `Download.jsx:1-5` are empty `<div></div>` stubs; no payment/download implementation exists. Preserved (already recorded in `PROJECT_STATUS_REPORT.md`).
- Route caveat: legacy only defines `/download` (empty page); Stage 1 had scaffolded `/download/[token]`. Stage 6 keeps both `/download` and `/download/[token]` as the same empty placeholder, so the route table has one extra dynamic blank route compared with legacy; decide during Stage 7/backend work whether `/download/[token]` stays.
- Hero image is now optimized/served through `next/image` (and contributes a preload link/`<img>` element) instead of a CSS background; visually equivalent but the DOM/resource-loading shape intentionally differs for the Next.js migration.
- `Hero` image is inside a `hidden md:block` panel but loaded eagerly on mobile too (legacy CSS background on the hidden element would not request). Preserved visual behavior; performance can be revisited after migration.
- Existing Stage 4 issue (`Section`/`SectionHeader` appending literal `undefined` to class when `className` is omitted) is visible on the landing page (`HowItWorks`, `Pricing`, `TemplateShowCase`); preserved as-is.

### Still only in `app/` (not yet converted)

- Router/entry files replaced by Next.js App Router rather than directly ported: `app/src/App.jsx`, `app/src/main.jsx`.
- Intentionally unported legacy files: `app/src/utils/getPath.jsx`, `app/src/utils/setPath.jsx` (deleted local builder state); `app/src/styles/App.css` (unused); `app/src/assets/{hero.png,react.svg,vite.svg}` (unused legacy assets); `app/index.html` (replaced by `app/layout.tsx`).
- All actual page/component/logic source in `app/src` now has a typed counterpart in `web/src`; `app/` remains untouched until the Stage 7 user decision.

## Stage 7 — Cleanup and handoff (completed)

### Decisions made

- **Deployment layout chosen after user approval: move `web/` contents to the repository root and delete `app/`** (recommended option).
  - Vercel now builds from the repository root with default settings and no Root Directory override or `vercel.json`; root `README.md`, `.env.example`, and `.gitignore` match the directory Next.js builds from.
  - Moved tracked/untracked Next.js source/config files (`src/`, `public/`, `package.json`, `package-lock.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `eslint.config.mjs`, `AGENTS.md`) to the root.
  - Did not move generated `web/node_modules`, `web/.next`, `web/next-env.d.ts`, or `web/tsconfig.tsbuildinfo`; they were removed and regenerated at the root.
  - Removed duplicate `web/.gitignore` and `web/README.md` after folding their content into the root files.
  - Deleted `app/` (the full legacy Vite app, including its legacy-only dependencies; source remains available at tag `v0-vite`). Stopped the leftover legacy Vite dev server that held Windows file locks on `app/node_modules` binaries.
  - Removed a stale root `node_modules/.vite` directory left behind before the fresh install.
  - `PROJECT_STATUS_REPORT.md` remains untouched and uncommitted.
- Cleaned up handoff docs and environment rules:
  - `README.md`: documents the root Next.js layout, current status, implemented vs missing features, tech stack, Node requirement, local commands, route table, env notes, root Vercel deployment, and the `v0-vite` legacy tag.
  - `.env.example`: documents that no env vars are read yet, the store is memory-only, and future server secrets must never use `NEXT_PUBLIC_`.
  - `.gitignore` (root, merged from root + `web/.gitignore`): ignores `.env`, `.env.*`, deps/build artifacts (`node_modules`, `/.next/`, `/out/`, `/build`, `next-env.d.ts`, `*.tsbuildinfo`), and keeps `!.env.example`.
- Dependency check: every dependency/devDependency in the root `package.json` is used or required by tooling (`next`, `react`, `react-dom`, `zod`, `zustand`, `lucide-react`; Tailwind/PostCSS, ESLint/Next config, TypeScript, Node/React types). No unused dependency was carried over. Legacy-only unused deps (`@hookform/resolvers`, `@supabase/supabase-js`, `framer-motion`, `react-hook-form`, `react-resizable-panels`, `react-router-dom`, `@tailwindcss/vite`, Vite) disappeared with `app/`.
- `src/app/layout.tsx`: replaced the generated global `LayoutProps<"/">` type with an explicit `{ children: ReactNode }` prop type. This is type-only and does not change runtime output; it lets `npx tsc --noEmit` pass on a fresh checkout before Next generates `.next/types`/`next-env.d.ts` (previously fresh `tsc` failed with `Cannot find name 'LayoutProps'`).
- No persistence, new features, or legacy bug fixes were added.

### Checks

- Standalone `npx tsc --noEmit` and `npm run lint` passed before the layout move (fresh `npm ci` in `web/`: 352 packages installed; npm emitted existing ESLint 10 peer-dependency override warnings from `eslint-config-next` plugins and 1 high-severity audit notice — dependency versions were not changed).
- Root fresh-install verification after the move:
  - Ran `npm ci` at the repository root (same 352 packages and same existing npm warnings/audit notice).
  - `npx tsc --noEmit` — pass before any build (proves standalone fresh-checkout typecheck works at the root with the `layout.tsx` type fix).
  - `npm run lint` — pass.
  - `npm run build` — pass (Next.js 16.5.3; routes `/`, `/builder`, `/payment`, `/download` static, `/download/[token]` dynamic, `/_not-found` static).
  - `next build` regenerated ignored `next-env.d.ts` and `tsconfig.tsbuildinfo`; no tracked changes from generation.
- `.gitignore` verification with `git check-ignore`: `.env`, `.env.local`, `.env.production` are ignored; `.env.example` is not ignored (negation rule).
- Confirmed `git status` shows `app/` and `web/` removed, root Next.js files present, `PROJECT_STATUS_REPORT.md` still untracked/unmodified, and all migration work remains uncommitted on `migrate/nextjs`.

