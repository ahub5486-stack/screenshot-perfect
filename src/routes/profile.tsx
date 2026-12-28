import { createFileRoute, Link } from "@tanstack/react-router";

import { GoogleButton } from "@/components/site/GoogleButton";
import { LanguagePicker } from "@/components/site/LanguagePicker";
import { pageHead } from "@/lib/page-head";
import { usePrefs, type Role } from "@/lib/prefs";
import type { Currency } from "@/lib/pricing";

export const Route = createFileRoute("/profile")({
  head: () => pageHead("Profile — Software Vala™", "Sign in, choose your language and currency, and switch between customer and creator views."),
  component: Profile,
});

const roles: { key: Role; label: string; note: string }[] = [
  { key: "customer", label: "Customer", note: "Browse and use agents" },
  { key: "creator", label: "Creator", note: "Submit your own agents" },
  { key: "admin", label: "Admin", note: "Review submissions" },
];
const currencies: { key: Currency; label: string }[] = [
  { key: "INR", label: "₹ Rupees" },
  { key: "USD", label: "$ Dollars" },
];
const pill = (on: boolean) =>
  `rounded-2xl border-2 p-3 text-left ${on ? "border-primary bg-accent" : "border-border bg-background hover:border-input"}`;

function Profile() {
  const { role, setRole, currency, setCurrency } = usePrefs();
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Profile</h1>

      <section className="mt-6 rounded-3xl border border-border bg-card p-5">
        <h2 className="text-xl font-bold">Sign in</h2>
        <p className="mt-1 text-muted-foreground">You're browsing as a guest. Sign-in happens in MyAgent with your Google account.</p>
        <div className="mt-4"><GoogleButton /></div>
      </section>

      <section className="mt-4 rounded-3xl border border-border bg-card p-5">
        <h2 className="text-xl font-bold">Language & prices</h2>
        <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
          <span>Language</span>
          <LanguagePicker />
        </div>
        <p className="mt-4">Show prices in</p>
        <div role="radiogroup" aria-label="Currency" className="mt-2 grid grid-cols-2 gap-3">
          {currencies.map((c) => (
            <button key={c.key} type="button" role="radio" aria-checked={currency === c.key} onClick={() => setCurrency(c.key)} className={pill(currency === c.key)}>
              <span className="font-bold">{c.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="mt-4 rounded-3xl border border-border bg-card p-5">
        <h2 className="text-xl font-bold">I am a…</h2>
        <div role="radiogroup" aria-label="Role" className="mt-3 grid gap-3 sm:grid-cols-3">
          {roles.map((r) => (
            <button key={r.key} type="button" role="radio" aria-checked={role === r.key} onClick={() => setRole(r.key)} className={pill(role === r.key)}>
              <span className="block font-bold">{r.label}</span>
              <span className="block text-sm text-muted-foreground">{r.note}</span>
            </button>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Preview switch on this device. Real roles will come from your account.</p>
        {role !== "customer" ? (
          <div className="mt-4 flex flex-wrap gap-3">
            <Link to="/creator" className="rounded-full bg-primary px-5 py-2 font-semibold text-primary-foreground">Open Creator Studio</Link>
            {role === "admin" ? (
              <Link to="/admin" className="rounded-full border border-input px-5 py-2 font-semibold text-foreground hover:bg-accent">Open Admin</Link>
            ) : null}
          </div>
        ) : null}
      </section>
    </main>
  );
}
