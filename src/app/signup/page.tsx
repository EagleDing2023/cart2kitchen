"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthShell, Field, Notice, PrimaryButton, textLink } from "@/components/auth-shell";
import { getSupabase } from "@/lib/supabase/client";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const supabase = getSupabase();
    if (!supabase) return setError("Accounts aren't set up yet.");
    setBusy(true);
    setError("");
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });
    setBusy(false);
    if (error) return setError(error.message);
    if (data.session) router.push("/"); // email confirmation turned off: signed in already
    else setSent(true);
  }

  if (sent) {
    return (
      <AuthShell title="Check your email" sub={`We sent a confirmation link to ${email}. Open it to finish signing up.`}>
        <Link href="/login" className={textLink}>Back to log in</Link>
      </AuthShell>
    );
  }

  return (
    <AuthShell title="Create an account" sub="Save your pantry and liked dinners to your account.">
      <form onSubmit={onSubmit} className="space-y-4">
        {error && <Notice kind="error">{error}</Notice>}
        <Field label="Email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field label="Password" type="password" autoComplete="new-password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} />
        <PrimaryButton type="submit" disabled={busy}>{busy ? "Creating account…" : "Sign up"}</PrimaryButton>
      </form>
      <p className="mt-6 text-[15px] text-[var(--c2k-ink-2)]">
        Already have an account? <Link href="/login" className={textLink}>Log in</Link>
      </p>
    </AuthShell>
  );
}
