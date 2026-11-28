import { RecipesResponseSchema, RequestSchema } from "@/lib/recipe";

// Runtime: Node (the default; an explicit `runtime` export is rejected with cacheComponents).
export const maxDuration = 30;

const JSON_SCHEMA = {
  type: "object",
  properties: {
    recipes: {
      type: "array",
      minItems: 3,
      maxItems: 3,
      items: {
        type: "object",
        properties: {
          name: { type: "string" },
          timeMinutes: { type: "integer" },
          usesFromList: { type: "array", items: { type: "string" } },
          missing: { type: "array", items: { type: "string" }, maxItems: 3 },
          steps: { type: "array", items: { type: "string" }, minItems: 3, maxItems: 6 },
          searchQuery: { type: "string" },
        },
        required: ["name", "timeMinutes", "usesFromList", "missing", "steps", "searchQuery"],
        additionalProperties: false,
      },
    },
  },
  required: ["recipes"],
  additionalProperties: false,
} as const;

const SYSTEM_PROMPT = `You suggest dinners someone can cook tonight from the ingredients they have.
Rules:
- Return exactly 3 different dinners.
- Each takes 45 minutes or less of total time.
- Use as many of the user's ingredients as possible. "usesFromList" lists only items from the user's list, spelled as given.
- Salt, pepper, cooking oil and water count as owned and never appear in "missing".
- "missing" has at most 3 common grocery items.
- Write 3-6 short imperative steps, each under 90 characters.
- "searchQuery" is the plain dish name, 2-5 words, without the word "recipe".
- Never include URLs anywhere.`;

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "bad_input" }, { status: 400 });
  }
  const parsed = RequestSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: "bad_input" }, { status: 400 });
  }

  const key = process.env.OPENROUTER_API_KEY;
  if (!key) {
    return Response.json({ error: "missing_key" }, { status: 500 });
  }

  try {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        "X-Title": "Cart2Kitchen",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        temperature: 0.7,
        response_format: {
          type: "json_schema",
          json_schema: { name: "recipes", strict: true, schema: JSON_SCHEMA },
        },
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: `My ingredients: ${parsed.data.ingredients.join(", ")}` },
        ],
      }),
      signal: AbortSignal.timeout(28_000),
    });

    if (!res.ok) {
      console.error("[recipes] openrouter status", res.status, (await res.text()).slice(0, 300));
      return Response.json({ error: "model_failed" }, { status: 502 });
    }

    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content;
    if (typeof content !== "string") {
      console.error("[recipes] no content in model response");
      return Response.json({ error: "model_failed" }, { status: 502 });
    }

    const out = RecipesResponseSchema.safeParse(JSON.parse(content));
    if (!out.success) {
      console.error("[recipes] zod failed", out.error.issues.slice(0, 3));
      return Response.json({ error: "model_failed" }, { status: 502 });
    }
    return Response.json({ recipes: out.data.recipes });
  } catch (err) {
    console.error("[recipes] request failed", err instanceof Error ? err.message : "unknown");
    return Response.json({ error: "model_failed" }, { status: 502 });
  }
}
