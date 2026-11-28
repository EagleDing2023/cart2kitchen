# Stage 2 prompt: paste into Claude Code ONLY after Stage 1 is live (hard stop 10:45 pm)

We're starting Stage 2 on a new branch. Re-read CLAUDE.md, spec.md and decisions.md first, and show me your plan before writing code.

Goal: Supabase accounts. Email + password sign up and log in, forgot password (an email with a reset link), and a reset-password page. A signed-in user's pantry and likes are saved to their account. Signed out, it keeps working exactly as now with localStorage.

Steps, committing after each:
1. `git checkout -b feat/accounts`.
2. Tell me to create a Supabase project in the browser (supabase.com → New project, name `cart2kitchen`, region Canada/US East) and stop. When I say done, tell me exactly which two values to copy (Project URL and the publishable/anon key) and to add them to `.env.local` myself as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Never read `.env*`.
3. Install `@supabase/supabase-js` and `@supabase/ssr`. Set up browser and server clients and the auth middleware for the App Router.
4. Give me one SQL script to paste into the Supabase SQL editor:
   - `profiles_pantry (user_id uuid primary key references auth.users, items text[] not null default '{}', updated_at timestamptz default now())`
   - `liked_recipes (id bigserial primary key, user_id uuid references auth.users not null, recipe jsonb not null, created_at timestamptz default now(), unique (user_id, (recipe->>'name')))`
   - Row-level security on both, with policies so a user can only select/insert/update/delete their own rows.
5. Pages: `/login` (log in + link to sign up), `/signup`, `/forgot-password`, `/reset-password`, plus an `/auth/callback` route. Use the same DESIGN.md styles: one centered column, max-width 400, the big headline, inputs, a black primary button. Header: "Sign in" when signed out; email + "Sign out" when signed in.
6. On sign-in, merge the localStorage pantry and likes into the account (union, dedupe by name), then read and write from Supabase while signed in.
7. Tell me to set Supabase Auth → URL configuration: Site URL = the live Vercel URL, and add the preview and localhost URLs as redirect URLs. Note: Supabase's built-in email sender only delivers to my team's email addresses and is rate-limited. That's fine for testing forgot-password with my own email.
8. Tell me to run `vercel env add NEXT_PUBLIC_SUPABASE_URL` and `vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY` for both production and preview (I paste the values myself).
9. Push the branch, then open the Vercel **preview URL** and test sign up → log out → forgot password → reset → log in → the pantry is still there. Take a Playwright screenshot of the login page.
10. If everything passes, open a PR with `gh pr create`, merge it, and confirm production redeployed.
