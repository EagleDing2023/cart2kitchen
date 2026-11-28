"use client";

import Link from "next/link";
import { useState } from "react";
import { AuthShell, Field, Notice, PrimaryButton, textLink } from "@/components/auth-shell";
import { getSupabase } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const supabase = getSupabase();
    if (!supabase) return setError("Accounts aren't set up yet.");
    setBusy(true);
    setError("");
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
    });
    setBusy(false);
    if (error) return setError(error.message);
    setSent(true);
  }

  return (
    <AuthShell title="Forgot password" sub="Enter your email and we'll send you a link to set a new password.">
      {sent ? (
        <Notice kind="info">If an account exists for {email}, a reset link is on its way. Open it in this browser.</Notice>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4">
          {error && <Notice kind="error">{error}</Notice>}
          <Field label="Email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <PrimaryButton type="submit" disabled={busy}>{busy ? "Sending…" : "Send reset link"}</PrimaryButton>
        </form>
      )}
      <p className="mt-6 text-[15px]"><Link href="/login" className={textLink}>Back to log in</Link></p>
    </AuthShell>
  );
}
