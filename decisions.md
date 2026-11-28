# Cart2Kitchen — decisions (locked Nov 27, 2026)

| # | Decision | Why |
|---|---|---|
| 1 | Clone **SuperCook's structure** (pantry left, results right, big "You can make N" headline, an assumed-staples note), not its brand | Proven simple flow: one click at a time. Their pink, patterned look is not copied. |
| 2 | Solve **"I have food, what do I make?"** only | Planning and shopping lists are a second product. Too big for the time. |
| 3 | AI generates exactly **3 recipes** via OpenRouter `google/gemini-2.5-flash`, with a JSON schema in `response_format` and a Zod check on the server | Structured, judgeable output. Broken JSON never reaches the UI. |
| 4 | **No streaming.** One request, skeleton cards while waiting | Lower risk for a short build. |
| 5 | **Pantry staples assumed** (salt, pepper, oil, water) | Otherwise every card says "missing: salt", which looks broken. |
| 6 | "Tonight" rule: ≤45 min, ≤3 missing items, 3–6 steps | Keeps results cookable and the cards short. |
| 7 | **Videos = search links**, not API results. TikTok/Instagram/YouTube search URLs built from `searchQuery` | The TikTok search API is research-only; Instagram hashtag search needs App Review; YouTube allows only ~100 searches a day. Links never break and can't be hallucinated. |
| 8 | **Protect the route:** POST only, input ≤500 characters, key credit-capped (~$2) in OpenRouter | The public URL spends real credit. No rate-limit service tonight. |
| 9 | **Deploys:** first `vercel --prod`, then `vercel git connect`. After that every push to `main` deploys, and branches get preview URLs | Teammates can ship without Eagle's Vercel login. |
| 10 | **Staged:** Stage 1 = localStorage memory (pantry, likes, last results). Stage 2 = Supabase accounts on a branch, hard stop 10:45 pm | A deployed working app first. Accounts would double the build. |
| 11 | Look: white, one deep leaf green `#1F7A4D`, near-black action button, Figtree only, Lucide icons | Green = "yours / you have". Black = "do something". No AI tropes (no cream + serif, no gradients). |
| 12 | Receipt photo input: **cut** for tonight | Feasible (Gemini reads images) but not needed to test the pipeline. On the stretch list. |

## Deferred polish (only after Stage 1 is live, in this order)
1. Hide steps behind "Show steps" on each card.
2. "Missing N" badge, sort cards by fewest missing, "Best match" tag on the top card.
3. Give "missing" pills more weight than "have" pills.
4. Pin Find dinners to the bottom of the sidebar on desktop.
5. Stale state: "Pantry changed. Find dinners again."
6. A model-picked meal icon tile per card (fixed list of Lucide icons).
7. Signature moment: a quick-add chip turns green and slides into the pantry.
