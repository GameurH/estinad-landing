# ESTINAD Landing (`web/landing`)

Marketing site and certified hardware storefront for ESTINAD (moved from `GameurH/estinad-landing` under `plans/018-one-repo.md`).

- **Stack:** Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · TypeScript 5 · npm · Supabase (`@supabase/supabase-js`).
- **Locales:** `en`, `fr`, `ar` (RTL) under `lib/dictionaries/` and `app/[locale]/`.
- **Checks (from `web/landing`):**
  - `npm ci`
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run build`
- **Rules:** reads the cloud only through Supabase (`.env.local` stays untracked); never imports from `apps/` or `packages/`.
- **Next.js 16 note:** APIs and conventions differ from older Next.js versions; consult `node_modules/next/dist/docs/` before changing framework wiring.
