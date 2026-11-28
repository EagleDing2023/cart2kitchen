# Cart2Kitchen

**Live:** https://cart2kitchen-seven.vercel.app

Tell it what's in your kitchen and get 3 dinners you can cook tonight.
Each card shows what it uses, what to buy (3 things or fewer), short steps, and "watch it made" links to TikTok, YouTube and Instagram.
Next.js + Tailwind + shadcn/ui on Vercel; recipes come from Gemini 2.5 Flash via OpenRouter, schema-checked with Zod.

## Run locally
1. `npm install`
2. Create `.env.local` with `OPENROUTER_API_KEY=sk-or-...` (never commit it).
3. `npm run dev` and open http://localhost:3000

Planning docs: `spec.md`, `decisions.md`, `DESIGN.md`, `CLAUDE.md`.
