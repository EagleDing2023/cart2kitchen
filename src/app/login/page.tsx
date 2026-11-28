"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AuthShell, Field, Notice, PrimaryButton, textLink } from "@/components/auth-shell";
import { getSupabase } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("error") === "link") {
      setError("That link has expired or was already used. Try again."); // eslint-disable-line react-hooks/set-state-in-effect
    }
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const supabase = getSupabase();
    if (!supabase) return setError("Accounts aren't set up yet.");
    setBusy(true);
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return setError(error.message);
    router.push("/");
  }

  return (
    <AuthShell title="Welcome back" sub="Log in to keep your pantry and liked dinners on every device.">
      <form onSubmit={onSubmit} className="space-y-4">
        {error && <Notice kind="error">{error}</Notice>}
        <Field label="Email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field label="Password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        <PrimaryButton type="submit" disabled={busy}>{busy ? "Logging in…" : "Log in"}</PrimaryButton>
      </form>
      <div className="mt-6 space-y-2 text-[15px] text-[var(--c2k-ink-2)]">
        <p><Link href="/forgot-password" className={textLink}>Forgot password?</Link></p>
        <p>New here? <Link href="/signup" className={textLink}>Create an account</Link></p>
      </div>
    </AuthShell>
  );
}
