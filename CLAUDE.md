# Cart2Kitchen — CLAUDE.md

A SuperCook-style web app: the user builds a pantry of ingredients they have, taps **Find dinners**, and gets exactly 3 dinners they can cook tonight. Each card shows what it uses, what's missing, short steps, a like button, and "Watch it made" search links (TikTok / Instagram / YouTube).

This is a **dress rehearsal** of the build pipeline for a hackathon. Speed and a working deployed app beat polish. Stage 1 only, unless told otherwise.

## Read before writing any code
1. `spec.md`: what to build, the exact API contract, the demo path.
2. `decisions.md`: choices already made. Don't reopen them.
3. `DESIGN.md` + `tokens.css`: the look. Follow them exactly.
4. `refs/README.md`: what was copied from SuperCook (structure) and what wasn't (brand).

## Stack
Next.js (App Router) + TypeScript + Tailwind v4 + shadcn/ui, deployed on Vercel. The only extra packages are `zod` and `lucide-react`. Ask before adding anything else.

## Hard rules
- **Secrets:** the OpenRouter key lives only in `.env.local` (local) and Vercel env vars (live). Never read, print, edit or commit any `.env*` file. Never put the key in client code; only `app/api/recipes/route.ts` reads `process.env.OPENROUTER_API_KEY`.
- **Design:** use only the colours, radii and type in `tokens.css`. One font (Figtree, via `next/font/google`). Icons from `lucide-react` only. No emoji, no gradients, no shadows beyond what DESIGN.md says, no decorative cards.
- **Scope:** build only what `spec.md` lists under Stage 1. If something seems missing, ask; don't invent features.
- **Order:** demo path first and working end to end before any polish.
- **Git:** commit after every step with a short conventional message (`feat:`, `chore:`, `fix:`). Never commit `.env*`.
- **Checks before every deploy:** `npm run build` passes, and `git status` shows no env files staged.
- When a step needs Eagle (keys, browser clicks, logins), stop and tell him exactly what to do, then wait.
