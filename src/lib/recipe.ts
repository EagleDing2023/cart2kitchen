import { z } from "zod";

export const RecipeSchema = z.object({
  name: z.string().min(1),
  timeMinutes: z.number().int(),
  usesFromList: z.array(z.string()),
  missing: z.array(z.string()).max(3),
  steps: z.array(z.string()).min(3).max(6),
  searchQuery: z.string().min(1),
});

export const RecipesResponseSchema = z.object({
  recipes: z.array(RecipeSchema).length(3),
});

export type Recipe = z.infer<typeof RecipeSchema>;

export const RequestSchema = z
  .object({
    ingredients: z.array(z.string().min(1).max(40)).min(2).max(40),
  })
  .refine((b) => b.ingredients.join("").length <= 500);

export function watchLinks(recipe: Recipe) {
  // The model sometimes ends searchQuery with "recipe"; strip it so we never search "x recipe recipe".
  const dish = recipe.searchQuery.replace(/\s+recipes?\s*$/i, "").trim();
  const q = encodeURIComponent(dish + " recipe");
  return [
    { label: "TikTok", href: `https://www.tiktok.com/search?q=${q}` },
    { label: "YouTube", href: `https://www.youtube.com/results?search_query=${q}` },
    { label: "Instagram", href: `https://www.instagram.com/explore/search/keyword/?q=${q}` },
  ];
}
