# ESTINAD Landing (`web/landing`)

Production marketing site for `estinad.com`, following `docs/marketing/Website Blueprint.md`, `docs/product/Company Strategy.md`, and `docs/marketing/brand/Brand Voice and Messaging.md`.

- **Stack:** Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · TypeScript 5 · Framer Motion · npm · Supabase (`@supabase/supabase-js`).
- **Locales:** `fr` (default), `ar` (RTL), `en` under `lib/dictionaries/` (`site-v3.ts`, `retail-landing/`, `en.ts`, `fr.ts`, `ar.ts`) and `app/[locale]/`. `proxy.ts` detects `estinad_locale` cookie → `Accept-Language` → `fr`. Missing dictionary keys fail `tsc`.
- **Canonical sitemap (15 routes):** `/`, `/products`, `/products/retail`, `/products/retail/trial`, `/products/retail/pricing`, `/products/restaurant`, `/products/distribution`, `/products/central`, `/architecture`, `/hardware` (`+ /quote`, `/compatibility`), `/partners`, `/enterprise`, `/demo`, `/company`, `/legal/privacy`, `/legal/terms`. Retired legacy paths 301-redirect in `next.config.ts`.
- **Brand:** tokens in `app/globals.css` follow `docs/marketing/brand/Brand Architecture and Visual Identity Guide.md` (Obsidian Monochrome master pages + single architectural product accents). Marks, lockups, and app icons in `public/brand/` are copies of `docs/marketing/` and are never edited.
- **Leads:** `/api/trial`, `/api/demo`, `/api/enterprise`, `/api/partners`, `/api/contact`, `/api/hardware-quote`, `/api/hardware-compatibility` persist via Supabase (`lib/leads.ts`, `lib/hardware-requests.ts`) with zero PII logged to stdout. Retail trial & demo forms are WhatsApp-phone-first (email optional).
- **Checks (from `web/landing`):**
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run build`
- **Rules:** reads the cloud only through Supabase (`.env.local` stays untracked); never imports from `apps/` or `packages/`. Native scrolling only: no smooth-scroll library, no parallax.
- **Next.js 16 note:** uses `proxy.ts` (not `middleware.ts`) and async `params`; read `node_modules/next/dist/docs/` before changing framework wiring.
