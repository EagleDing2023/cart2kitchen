import { Check, Clock, Heart, Play, Plus } from "lucide-react";
import { type Recipe, watchLinks } from "@/lib/recipe";

export function RecipeCard({
  recipe,
  liked,
  onToggleLike,
}: {
  recipe: Recipe;
  liked: boolean;
  onToggleLike: () => void;
}) {
  return (
    <article className="rounded-[var(--c2k-radius-card)] border border-[var(--c2k-line)] bg-white px-6 py-[22px]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[22px] font-bold tracking-[-0.01em] text-[var(--c2k-ink)]">{recipe.name}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-[14px] text-[var(--c2k-muted)]">
            <Clock className="size-4" aria-hidden />
            {recipe.timeMinutes} min · uses {recipe.usesFromList.length} of your ingredients
          </p>
        </div>
        <button
          type="button"
          onClick={onToggleLike}
          aria-label={liked ? `Unlike ${recipe.name}` : `Like ${recipe.name}`}
          aria-pressed={liked}
          className="grid size-11 shrink-0 place-items-center rounded-[var(--c2k-radius-control)] border border-[var(--c2k-line)] text-[var(--c2k-ink-2)] hover:bg-[var(--c2k-surface)] focus-visible:outline-2 focus-visible:outline-[var(--c2k-green)]"
        >
          <Heart
            className="size-5"
            aria-hidden
            fill={liked ? "var(--c2k-green)" : "none"}
            stroke={liked ? "var(--c2k-green)" : "currentColor"}
          />
        </button>
      </div>

      <div className="mt-5 grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
        <ul className="flex flex-wrap content-start gap-2" aria-label="Ingredients">
          {recipe.usesFromList.map((item) => (
            <li
              key={"h" + item}
              className="inline-flex items-center gap-1.5 rounded-[var(--c2k-radius-pill)] bg-[var(--c2k-green-tint)] px-2.5 py-1 text-[14px] text-[var(--c2k-green-ink)]"
            >
              <Check className="size-[13px]" aria-hidden />
              {item}
            </li>
          ))}
          {recipe.missing.map((item) => (
            <li
              key={"m" + item}
              className="inline-flex items-center gap-1.5 rounded-[var(--c2k-radius-pill)] border-[1.5px] border-dashed border-[var(--c2k-missing-border)] px-2.5 py-[3px] text-[14px] text-[var(--c2k-ink-2)]"
            >
              <Plus className="size-[13px]" aria-hidden />
              buy {item}
            </li>
          ))}
        </ul>
        <ol className="list-decimal space-y-1 pl-5 text-[15px] leading-[1.6] text-[var(--c2k-ink-2)] marker:text-[var(--c2k-muted)]">
          {recipe.steps.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--c2k-line-soft)] pt-4">
        <span className="mr-1 text-[14px] font-semibold text-[var(--c2k-muted)]">Watch it made</span>
        {watchLinks(recipe).map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-[var(--c2k-radius-chip)] border border-[var(--c2k-line)] px-3 text-[14px] font-medium text-[var(--c2k-ink)] hover:bg-[var(--c2k-surface)] focus-visible:outline-2 focus-visible:outline-[var(--c2k-green)]"
          >
            <Play className="size-3.5" aria-hidden />
            {l.label}
          </a>
        ))}
      </div>
    </article>
  );
}

export function SkeletonCard() {
  return (
    <div
      aria-hidden
      className="animate-pulse rounded-[var(--c2k-radius-card)] border border-[var(--c2k-line)] bg-white px-6 py-[22px]"
    >
      <div className="flex justify-between gap-4">
        <div className="flex-1 space-y-2">
          <div className="h-6 w-1/2 rounded-md bg-[var(--c2k-surface)]" />
          <div className="h-4 w-1/3 rounded-md bg-[var(--c2k-surface)]" />
        </div>
        <div className="size-11 rounded-[var(--c2k-radius-control)] bg-[var(--c2k-surface)]" />
      </div>
      <div className="mt-5 grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
        <div className="flex flex-wrap gap-2">
          {[80, 64, 96, 72].map((w, i) => (
            <div key={i} className="h-7 rounded-[var(--c2k-radius-pill)] bg-[var(--c2k-surface)]" style={{ width: w }} />
          ))}
        </div>
        <div className="space-y-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-4 rounded-md bg-[var(--c2k-surface)]" />
          ))}
        </div>
      </div>
      <div className="mt-5 flex gap-2 border-t border-[var(--c2k-line-soft)] pt-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-9 w-24 rounded-[var(--c2k-radius-chip)] bg-[var(--c2k-surface)]" />
        ))}
      </div>
    </div>
  );
}
