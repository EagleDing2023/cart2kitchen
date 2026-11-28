# Cart2Kitchen — spec

## Problem
"I have food, what do I make?" Someone just got home with groceries and no plan. SuperCook solves this with a recipe database. We solve it with an AI that returns 3 dinners you can cook **tonight**, plus links to watch them made.

## User
A student or young adult cooking for themselves. Has a handful of ingredients and wants an answer in one click.

## Demo path (must work end to end, under 60 seconds)
1. Open the live URL. Read "What's in your kitchen?"
2. Tap 4–5 quick-add chips (e.g. chicken thighs, rice, eggs, spinach, garlic), or type one and press Enter.
3. Tap **Find dinners**. Skeleton cards appear.
4. The headline changes to "You can make **3 dinners**", with 3 recipe cards.
5. Tap the heart on one card. Tap its **TikTok** link, which opens a TikTok search for that dish in a new tab.
6. Refresh the page. The pantry and the liked recipe are still there.

## Stage 1 — build this

### One screen, two columns (stacks on phones)
**Left: Your pantry** (desktop: 360–380px sidebar with a right border. Phone: on top.)
- Header: "Your pantry", plus a count ("6 ingredients").
- Input "Add an ingredient" with a Lucide `Plus` icon. Enter adds the item: trimmed, lowercased, deduplicated, at most 40 characters.
- Selected ingredients appear as **solid green chips with an `X`**. Tapping one removes it.
- **Find dinners** button: near-black, full width, 52px tall. Disabled with the hint "Add at least 2 ingredients" when the pantry has fewer than 2 items. On phones it's a sticky bottom bar.
- Quick-add groups, each a label plus grey chips. Tapping a chip adds it to the pantry; chips already in the pantry are hidden.
  - **Basics:** eggs, rice, pasta, butter, onion, garlic, milk, flour
  - **Vegetables:** spinach, tomatoes, bell pepper, carrots, frozen peas, potatoes
  - **Protein:** chicken thighs, ground beef, tofu, canned tuna, cheddar, black beans
- A small text button, "Try an example pantry", that fills: chicken thighs, jasmine rice, eggs, baby spinach, garlic, soy sauce.
- Footnote: "We assume you have salt, pepper, oil and water."

**Right: results**
- Empty state (no search yet): headline "What's in your kitchen?" and the sub-line "Add what you have. We'll find dinners you can make tonight."
- Loading: headline "Finding dinners…" and 3 skeleton cards the same shape as real cards.
- Success: headline "You can make **3 dinners**" (the number part in green), sub-line "Each one uses your pantry and needs 3 things or fewer from the store." Then 3 recipe cards.
- Error: a plain message, "Couldn't get dinners right now. Try again.", with a **Try again** button. No raw error text.

**Recipe card** (see DESIGN.md for exact styling)
- Name, a Lucide `Clock` with "{time} min · uses {n} of your ingredients".
- A heart like button (Lucide `Heart`, filled green when liked), top right, 44×44, `aria-label`.
- Pills: each used ingredient (green tint + `Check`), each missing one (dashed outline + `Plus`, text "buy {item}").
- An ordered list of steps.
- A footer row: "Watch it made" plus three link buttons with a Lucide `Play` icon, opening in a new tab (`target="_blank" rel="noopener noreferrer"`):
  - TikTok: `https://www.tiktok.com/search?q={q}`
  - YouTube: `https://www.youtube.com/results?search_query={q}`
  - Instagram: `https://www.instagram.com/explore/search/keyword/?q={q}`
  - `{q}` = `encodeURIComponent(recipe.searchQuery + " recipe")`. Never let the model produce URLs.

**Header**
- Lucide `ChefHat` in green plus the wordmark "Cart2Kitchen" (Figtree 800).
- Right side: a "Liked ({n})" button. Clicking it swaps the results area for the liked recipes (same cards, with a "Back" link). With no likes: "No liked dinners yet."

**Persistence (localStorage, no accounts in Stage 1)**
- `c2k:pantry`: string array.
- `c2k:likes`: array of full recipe objects (dedupe by name).
- `c2k:lastResults`: the last 3 recipes, so a refresh still shows them.
- Wrap every read and write in try/catch. Never crash if storage is empty or blocked.

### API: `POST /api/recipes` (`app/api/recipes/route.ts`)
- Runtime: Node. Set `export const maxDuration = 30`.
- Request body: `{ "ingredients": string[] }`. Validate with Zod: 2–40 items, each a 1–40 character string, **joined length at most 500 characters**. Otherwise return 400 `{ error: "bad_input" }`.
- Only POST is allowed. Any other method gets 405 (the Next default is fine).
- If `process.env.OPENROUTER_API_KEY` is missing, return 500 `{ error: "missing_key" }`.
- Call `https://openrouter.ai/api/v1/chat/completions` with:
  - headers: `Authorization: Bearer <key>`, `Content-Type: application/json`, `X-Title: Cart2Kitchen`
  - `model: "google/gemini-2.5-flash"`, `temperature: 0.7`
  - `response_format: { type: "json_schema", json_schema: { name: "recipes", strict: true, schema: <the schema below> } }`
- System prompt rules for the model:
  - Return exactly 3 different dinners.
  - Each takes 45 minutes or less of total time.
  - Use as many of the user's ingredients as possible.
  - Salt, pepper, cooking oil and water count as owned and never appear in `missing`.
  - `missing` has at most 3 common grocery items.
  - Write 3–6 short imperative steps, each under 90 characters.
  - `searchQuery` is the plain dish name, 2–5 words.
  - Never include URLs.
- Response schema (also validate the parsed model output with Zod):

```json
{
  "type": "object",
  "properties": {
    "recipes": {
      "type": "array", "minItems": 3, "maxItems": 3,
      "items": {
        "type": "object",
        "properties": {
          "name": { "type": "string" },
          "timeMinutes": { "type": "integer" },
          "usesFromList": { "type": "array", "items": { "type": "string" } },
          "missing": { "type": "array", "items": { "type": "string" }, "maxItems": 3 },
          "steps": { "type": "array", "items": { "type": "string" }, "minItems": 3, "maxItems": 6 },
          "searchQuery": { "type": "string" }
        },
        "required": ["name", "timeMinutes", "usesFromList", "missing", "steps", "searchQuery"],
        "additionalProperties": false
      }
    }
  },
  "required": ["recipes"],
  "additionalProperties": false
}
```

- If OpenRouter fails or the output fails Zod, return 502 `{ error: "model_failed" }`. Log the reason server-side with no key in the log.
- Success: 200 `{ recipes: [...] }`.

## Stage 2 — NOT now (separate branch, see `stage2-prompt.md`)
Supabase email and password login, forgot or reset password, and the pantry and likes saved per account.

## Out of scope
Food photos, receipt scanning, nutrition, filters, grocery store APIs, shopping lists, meal plans, real video embeds.
