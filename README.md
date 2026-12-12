# 06-notehub-nextjs

NoteHub — a notes app built with Next.js (App Router), TanStack Query, axios,
Formik and CSS Modules.

## Routes

- `/` — home page with general information
- `/notes` — list of notes with search, pagination and note creation
  (server-side prefetch + hydration)
- `/notes/[id]` — note details (server-side prefetch + hydration)

## Getting started

1. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_NOTEHUB_TOKEN`.
2. Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm run format` — Prettier
