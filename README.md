# Top Riads Marrakech

Production-grade, multilingual hospitality booking website for **Top Riads Marrakech**, a co-hosting operator that professionally manages a portfolio of riads in Marrakech and sells rooms directly to international travellers.

> **Co-hosting operator model — we are the host, not a marketplace.**
> Comparable companies: Houst (UK), Vacasa (US), Sonder (global).

---

## Tech stack

| Component | Technology |
|---|---|
| Framework | **Next.js 14** (App Router, RSC) |
| Database | **MariaDB / MySQL** + **Prisma ORM** |
| Styling | **Tailwind CSS** (with `tailwindcss-rtl`) |
| Auth | **NextAuth.js** (admin + owner portals) |
| i18n | **next-intl** (FR default, EN, AR, ES) |
| AI Chatbot | **OpenRouter API** (RAG-powered, multilingual) |
| Images | **Cloudinary** |
| Payments | **Stripe** |
| Email | **Resend** |
| WhatsApp | **Wati.io** |
| Hosting | **Vercel** |

## Languages & URL structure

| Locale | Prefix | Direction |
|---|---|---|
| French (default) | _none_ | LTR |
| English | `/en/` | LTR |
| Arabic | `/ar/` | **RTL** |
| Spanish | `/es/` | LTR |

## Project structure (high level)

```
topriadsmarrakech/
├── prisma/                       # Prisma schema + seed
├── messages/                     # next-intl message bundles (fr/en/ar/es)
├── public/                       # Static assets, robots.txt
├── src/
│   ├── app/
│   │   ├── [locale]/             # Public pages (home, rooms, blog, …)
│   │   ├── admin/                # Admin dashboard (auth-protected)
│   │   ├── owner-portal/         # Owner read-only portal
│   │   └── api/                  # Public + admin + owner API routes
│   ├── components/               # UI primitives + domain components
│   ├── i18n/                     # Locale config + next-intl wiring
│   ├── lib/                      # prisma, auth, openrouter, rag, cloudinary…
│   ├── hooks/
│   ├── styles/globals.css        # Tailwind + design tokens + RTL
│   └── types/
├── middleware.ts                 # next-intl locale routing
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Configure env
cp .env.example .env.local
# …fill in DATABASE_URL, OPENROUTER_API_KEY, etc.

# 3. Initialise the database
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed

# 4. Run the dev server
npm run dev
```

Then open <http://localhost:3000> (FR), <http://localhost:3000/en>, `/ar`, `/es`.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the Next.js dev server |
| `npm run build` | Production build |
| `npm run start` | Start the production server |
| `npm run lint` | ESLint |
| `npm run typecheck` | Strict TypeScript check |
| `npm run prisma:migrate` | Apply Prisma migrations (dev) |
| `npm run prisma:seed` | Seed the database with riads, rooms, blog posts… |

## Build status

This repository is being built incrementally per `TopRiadsMarrakech_PRD_v4.md`.

- [x] **Step 1 — Project scaffolding** (this commit)
- [ ] Step 2 — Prisma schema & seed data
- [ ] Step 3 — Internationalization (4 locales, full message bundles)
- [ ] Step 4 — Layout & core components (Header, Footer, UI, SEO)
- [ ] Step 5 — Public pages
- [ ] Step 6 — AI chatbot (RAG + OpenRouter)
- [ ] Step 7 — Admin dashboard
- [ ] Step 8 — Owner portal
- [ ] Step 9 — SEO (JSON-LD, hreflang, sitemaps)
- [ ] Step 10 — API routes

## Documentation

The single source of truth for product requirements is the PRD attached to this project (`TopRiadsMarrakech_PRD_v4.md`). All code in this repo follows that spec — deviations require explicit approval.

## License

CONFIDENTIAL — Internal use only.
