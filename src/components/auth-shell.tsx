import { ChefHat } from "lucide-react";
import Link from "next/link";

export function AuthShell({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-white">
      <header className="flex h-16 items-center border-b border-[var(--c2k-line)] px-5 md:px-9">
        <Link href="/" className="flex items-center gap-2">
          <ChefHat className="size-6 text-[var(--c2k-green)]" aria-hidden />
          <span className="text-[18px] font-extrabold tracking-[-0.02em] text-[var(--c2k-ink)]">Cart2Kitchen</span>
        </Link>
      </header>
      <main className="mx-auto w-full max-w-[400px] px-5 py-12">
        <h1 className="text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[var(--c2k-ink)] md:text-[44px] md:leading-[1.05]">
          {title}
        </h1>
        {sub && <p className="mt-3 text-[16px] leading-[1.6] text-[var(--c2k-ink-2)]">{sub}</p>}
        <div className="mt-8">{children}</div>
      </main>
    </div>
  );
}

export function Field({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-[14px] font-semibold text-[var(--c2k-ink)]">{label}</span>
      <input
        {...props}
        className="mt-1.5 h-[54px] w-full rounded-[var(--c2k-radius-control)] border-[1.5px] border-[var(--c2k-line-strong)] px-4 text-[16px] text-[var(--c2k-ink)] placeholder:text-[var(--c2k-muted)] focus:outline-2 focus:outline-offset-0 focus:outline-[var(--c2k-green)] md:h-12"
      />
    </label>
  );
}

export function PrimaryButton({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className="flex h-[52px] w-full items-center justify-center rounded-[var(--c2k-radius-control)] bg-[var(--c2k-ink)] text-[16px] font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--c2k-green)] disabled:bg-[var(--c2k-disabled)] disabled:text-[var(--c2k-muted)]"
    >
      {children}
    </button>
  );
}

export function Notice({ kind, children }: { kind: "error" | "info"; children: React.ReactNode }) {
  return (
    <p
      role={kind === "error" ? "alert" : "status"}
      className={
        kind === "error"
          ? "rounded-[var(--c2k-radius-control)] border border-[#b42318] px-4 py-3 text-[15px] text-[#b42318]"
          : "rounded-[var(--c2k-radius-control)] bg-[var(--c2k-green-tint)] px-4 py-3 text-[15px] text-[var(--c2k-green-ink)]"
      }
    >
      {children}
    </p>
  );
}

export const textLink = "font-semibold text-[var(--c2k-green)] underline-offset-4 hover:underline";
