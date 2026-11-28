import type { SupabaseClient } from "@supabase/supabase-js";
import type { Recipe } from "@/lib/recipe";

/** Merge local pantry + likes into the account (union, likes deduped by name) and return the merged data. */
export async function mergeIntoAccount(
  supabase: SupabaseClient,
  userId: string,
  localPantry: string[],
  localLikes: Recipe[],
) {
  const [{ data: pantryRow, error: e1 }, { data: likeRows, error: e2 }] = await Promise.all([
    supabase.from("profiles_pantry").select("items").eq("user_id", userId).maybeSingle(),
    supabase.from("liked_recipes").select("recipe").eq("user_id", userId).order("created_at"),
  ]);
  if (e1 || e2) throw e1 ?? e2;

  const remotePantry: string[] = pantryRow?.items ?? [];
  const pantry = [...new Set([...remotePantry, ...localPantry])].slice(0, 40);

  const remoteLikes = (likeRows ?? []).map((r) => r.recipe as Recipe);
  const names = new Set(remoteLikes.map((r) => r.name));
  const newLikes = localLikes.filter((r) => !names.has(r.name));

  await savePantry(supabase, userId, pantry);
  if (newLikes.length) {
    const { error } = await supabase
      .from("liked_recipes")
      .insert(newLikes.map((recipe) => ({ user_id: userId, recipe })));
    if (error && error.code !== "23505") throw error;
  }
  return { pantry, likes: [...remoteLikes, ...newLikes] };
}

export async function savePantry(supabase: SupabaseClient, userId: string, items: string[]) {
  const { error } = await supabase
    .from("profiles_pantry")
    .upsert({ user_id: userId, items, updated_at: new Date().toISOString() });
  if (error) throw error;
}

export async function addLike(supabase: SupabaseClient, userId: string, recipe: Recipe) {
  const { error } = await supabase.from("liked_recipes").insert({ user_id: userId, recipe });
  if (error && error.code !== "23505") throw error; // 23505 = already liked
}

export async function removeLike(supabase: SupabaseClient, userId: string, name: string) {
  const { error } = await supabase.from("liked_recipes").delete().eq("user_id", userId).eq("recipe->>name", name);
  if (error) throw error;
}
