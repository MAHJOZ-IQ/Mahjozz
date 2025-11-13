# Mahjooz - Starter (Next.js + Tailwind + Supabase)

## What's included
- Next.js pages (Arabic UI, black/white theme)
- Supabase client setup
- Tailwind CSS ready
- Basic pages: index, query, report, login, signup, dashboard
- README with instructions to run locally and deploy to Vercel

## Quick start (on desktop or Stackblitz)
1. Extract the ZIP.
2. Run `npm install`.
3. Put your Supabase keys in `.env.local` (this file is already included if you provided keys).
4. Run `npm run dev` and open http://localhost:3000

## Deploy to Vercel
- Push this repo to GitHub and import to Vercel.
- Add environment variables in Vercel settings:
  - NEXT_PUBLIC_SUPABASE_URL
  - NEXT_PUBLIC_SUPABASE_ANON_KEY
