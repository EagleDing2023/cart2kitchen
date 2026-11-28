"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthShell, Field, Notice, PrimaryButton, textLink } from "@/components/auth-shell";
import { getSupabase } from "@/lib/supabase/client";
import { useUser } from "@/lib/use-user";

export default function ResetPasswordPage() {
  const router = useRouter();
  const { user, loading } = useUser();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const supabase = getSupabase();
    if (!supabase) return;
    setBusy(true);
    setError("");
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) return setError(error.message);
    router.push("/");
  }

  if (!loading && !user) {
    return (
      <AuthShell title="Set a new password" sub="Open the reset link from your email first.">
        <Link href="/forgot-password" className={textLink}>Send a new reset link</Link>
      </AuthShell>
    );
  }

  return (
    <AuthShell title="Set a new password" sub={user ? `For ${user.email}` : undefined}>
      <form onSubmit={onSubmit} className="space-y-4">
        {error && <Notice kind="error">{error}</Notice>}
        <Field label="New password" type="password" autoComplete="new-password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} />
        <PrimaryButton type="submit" disabled={busy || loading}>{busy ? "Saving…" : "Save new password"}</PrimaryButton>
      </form>
    </AuthShell>
  );
}
