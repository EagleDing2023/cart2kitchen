"use client";

import { ArrowLeft, ArrowRight, ChefHat, Plus, X } from "lucide-react";
import { useEffect, useState } from "react";
import { RecipeCard, SkeletonCard } from "@/components/recipe-card";
import type { Recipe } from "@/lib/recipe";
import { KEYS, load, save } from "@/lib/storage";

const GROUPS = [
  { label: "Basics", items: ["eggs", "rice", "pasta", "butter", "onion", "garlic", "milk", "flour"] },
  { label: "Vegetables", items: ["spinach", "tomatoes", "bell pepper", "carrots", "frozen peas", "potatoes"] },
  { label: "Protein", items: ["chicken thighs", "ground beef", "tofu", "canned tuna", "cheddar", "black beans"] },
];
const EXAMPLE = ["chicken thighs", "jasmine rice", "eggs", "baby spinach", "garlic", "soy sauce"];

type Status = "idle" | "loading" | "success" | "error";

export function App() {
  const [pantry, setPantry] = useState<string[]>([]);
  const [likes, setLikes] = useState<Recipe[]>([]);
  const [results, setResults] = useState<Recipe[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [view, setView] = useState<"results" | "liked">("results");
  const [draft, setDraft] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Read localStorage once after mount (not during SSR).
    /* eslint-disable react-hooks/set-state-in-effect */
    setPantry(load<string[]>(KEYS.pantry, []));
    setLikes(load<Recipe[]>(KEYS.likes, []));
    const last = load<Recipe[]>(KEYS.lastResults, []);
    if (Array.isArray(last) && last.length) {
      setResults(last);
      setStatus("success");
    }
    setReady(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (ready) save(KEYS.pantry, pantry);
  }, [pantry, ready]);
  useEffect(() => {
    if (ready) save(KEYS.likes, likes);
  }, [likes, ready]);

  function add(raw: string) {
    const item = raw.trim().toLowerCase().slice(0, 40);
    if (!item) return;
    setPantry((p) => (p.includes(item) || p.length >= 40 ? p : [...p, item]));
  }
  function remove(item: string) {
    setPantry((p) => p.filter((x) => x !== item));
  }
  function toggleLike(r: Recipe) {
    setLikes((l) => (l.some((x) => x.name === r.name) ? l.filter((x) => x.name !== r.name) : [...l, r]));
  }

  async function findDinners() {
    if (pantry.length < 2 || status === "loading") return;
    setView("results");
    setStatus("loading");
    try {
      const res = await fetch("/api/recipes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingredients: pantry }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { recipes: Recipe[] };
      setResults(data.recipes);
      save(KEYS.lastResults, data.recipes);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const canFind = pantry.length >= 2;
  const isLiked = (r: Recipe) => likes.some((x) => x.name === r.name);

  return (
    <div className="flex min-h-full flex-1 flex-col bg-white pb-[92px] md:pb-0">
      <header className="flex h-16 items-center justify-between border-b border-[var(--c2k-line)] px-5 md:px-9">
        <div className="flex items-center gap-2">
          <ChefHat className="size-6 text-[var(--c2k-green)]" aria-hidden />
          <span className="text-[18px] font-extrabold tracking-[-0.02em] text-[var(--c2k-ink)]">Cart2Kitchen</span>
        </div>
        <button
          type="button"
          onClick={() => setView(view === "liked" ? "results" : "liked")}
          aria-pressed={view === "liked"}
          className="h-11 rounded-[var(--c2k-radius-control)] px-3 text-[15px] font-semibold text-[var(--c2k-ink)] hover:bg-[var(--c2k-surface)] focus-visible:outline-2 focus-visible:outline-[var(--c2k-green)]"
        >
          Liked ({likes.length})
        </button>
      </header>

      <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-wrap">
        {/* Pantry */}
        <aside className="w-full border-b border-[var(--c2k-line)] px-5 py-6 md:flex-[1_1_320px] md:max-w-[380px] md:border-b-0 md:border-r md:px-7 md:py-8">
          <div className="flex items-baseline justify-between">
            <h2 className="text-[20px] font-bold text-[var(--c2k-ink)]">Your pantry</h2>
            <span className="text-[14px] text-[var(--c2k-muted)]">
              {pantry.length} {pantry.length === 1 ? "ingredient" : "ingredients"}
            </span>
          </div>

          <form
            className="relative mt-4"
            onSubmit={(e) => {
              e.preventDefault();
              add(draft);
              setDraft("");
            }}
          >
            <Plus className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-[var(--c2k-muted)]" aria-hidden />
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={40}
              placeholder="Add an ingredient"
              aria-label="Add an ingredient"
              className="h-[54px] w-full rounded-[var(--c2k-radius-control)] border-[1.5px] border-[var(--c2k-line-strong)] pl-11 pr-4 text-[16px] text-[var(--c2k-ink)] placeholder:text-[var(--c2k-muted)] focus:outline-2 focus:outline-offset-0 focus:outline-[var(--c2k-green)] md:h-12"
            />
          </form>

          {pantry.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Your ingredients">
              {pantry.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => remove(item)}
                    aria-label={`Remove ${item}`}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--c2k-radius-chip)] bg-[var(--c2k-green)] px-3 text-[15px] font-semibold text-white hover:bg-[var(--c2k-green-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--c2k-green)]"
                  >
                    {item}
                    <X className="size-3.5" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="fixed inset-x-0 bottom-0 z-10 border-t border-[var(--c2k-line)] bg-white px-5 py-3.5 md:static md:mt-5 md:border-0 md:p-0">
            <button
              type="button"
              onClick={findDinners}
              disabled={!canFind || status === "loading"}
              className="flex h-[52px] w-full items-center justify-center gap-2 rounded-[var(--c2k-radius-control)] bg-[var(--c2k-ink)] text-[16px] font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--c2k-green)] disabled:bg-[var(--c2k-disabled)] disabled:text-[var(--c2k-muted)]"
            >
              Find dinners
              <ArrowRight className="size-5" aria-hidden />
            </button>
            {!canFind && (
              <p className="mt-2 text-center text-[14px] text-[var(--c2k-muted)]">Add at least 2 ingredients</p>
            )}
          </div>

          <div className="mt-7 space-y-5">
            {GROUPS.map((g) => {
              const items = g.items.filter((i) => !pantry.includes(i));
              if (!items.length) return null;
              return (
                <div key={g.label}>
                  <h3 className="text-[13px] font-bold uppercase tracking-[0.06em] text-[var(--c2k-muted)]">{g.label}</h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {items.map((i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => add(i)}
                        className="min-h-[38px] rounded-[var(--c2k-radius-chip)] bg-[var(--c2k-surface)] px-3 text-[15px] text-[var(--c2k-ink-2)] hover:bg-[var(--c2k-disabled)] focus-visible:outline-2 focus-visible:outline-[var(--c2k-green)]"
                      >
                        {i}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => EXAMPLE.forEach(add)}
            className="mt-6 min-h-11 text-[15px] font-semibold text-[var(--c2k-green)] underline-offset-4 hover:underline"
          >
            Try an example pantry
          </button>
          <p className="mt-2 text-[14px] text-[var(--c2k-muted)]">We assume you have salt, pepper, oil and water.</p>
        </aside>

        {/* Results */}
        <main className="w-full px-5 py-7 md:flex-[999_1_560px] md:w-auto md:px-9 md:py-8" aria-live="polite">
          {view === "liked" ? (
            <>
              <button
                type="button"
                onClick={() => setView("results")}
                className="mb-3 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-[var(--c2k-ink)] hover:underline"
              >
                <ArrowLeft className="size-4" aria-hidden /> Back
              </button>
              <Headline>Liked dinners</Headline>
              {likes.length === 0 ? (
                <Sub>No liked dinners yet.</Sub>
              ) : (
                <Cards>
                  {likes.map((r) => (
                    <RecipeCard key={r.name} recipe={r} liked onToggleLike={() => toggleLike(r)} />
                  ))}
                </Cards>
              )}
            </>
          ) : status === "loading" ? (
            <>
              <Headline>Finding dinners…</Headline>
              <Cards>
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </Cards>
            </>
          ) : status === "error" ? (
            <>
              <Headline>What&apos;s in your kitchen?</Headline>
              <Sub>Couldn&apos;t get dinners right now. Try again.</Sub>
              <button
                type="button"
                onClick={findDinners}
                className="mt-5 h-11 rounded-[var(--c2k-radius-control)] bg-[var(--c2k-ink)] px-5 text-[15px] font-bold text-white"
              >
                Try again
              </button>
            </>
          ) : status === "success" && results.length ? (
            <>
              <Headline>
                You can make <span className="text-[var(--c2k-green)]">{results.length} dinners</span>
              </Headline>
              <Sub>Each one uses your pantry and needs 3 things or fewer from the store.</Sub>
              <Cards>
                {results.map((r) => (
                  <RecipeCard key={r.name} recipe={r} liked={isLiked(r)} onToggleLike={() => toggleLike(r)} />
                ))}
              </Cards>
            </>
          ) : (
            <>
              <Headline>What&apos;s in your kitchen?</Headline>
              <Sub>Add what you have. We&apos;ll find dinners you can make tonight.</Sub>
            </>
          )}
        </main>
      </div>
    </div>
  );
}

function Headline({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[var(--c2k-ink)] md:text-[44px] md:leading-[1.05]">
      {children}
    </h1>
  );
}
function Sub({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 text-[16px] leading-[1.6] text-[var(--c2k-ink-2)]">{children}</p>;
}
function Cards({ children }: { children: React.ReactNode }) {
  return <div className="mt-7 flex flex-col gap-6">{children}</div>;
}
