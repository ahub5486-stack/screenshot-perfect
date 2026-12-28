import { createFileRoute, Link } from "@tanstack/react-router";

import { categories } from "@/data/catalog";
import { pageHead } from "@/lib/page-head";
import { usePrefs } from "@/lib/prefs";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [...pageHead("Admin — Software Vala™", "Review agents submitted by creators.").meta, { name: "robots", content: "noindex" }],
  }),
  component: Admin,
});

function Admin() {
  const { role, drafts, ready } = usePrefs();
  if (ready && role !== "admin") {
    return (
      <main className="mx-auto max-w-md px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">Admins only</h1>
        <p className="mt-2 text-muted-foreground">Switch to the Admin view in your profile to open this page.</p>
        <Link to="/profile" className="mt-6 inline-block rounded-full bg-primary px-5 py-2 font-semibold text-primary-foreground">Go to Profile</Link>
      </main>
    );
  }
  const waiting = drafts.filter((d) => d.status === "Sent for review");
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Admin</h1>
      <p className="mt-1 text-muted-foreground">Preview: shows agents sent for review from this device. The real review queue arrives with the live marketplace.</p>
      {waiting.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-border bg-card p-5 text-muted-foreground">Nothing is waiting for review.</p>
      ) : (
        <ul className="mt-6 space-y-2">
          {waiting.map((d) => (
            <li key={d.id} className="rounded-2xl border border-border bg-card p-4">
              <p className="font-bold">{d.name}</p>
              <p className="text-sm text-muted-foreground">{categories.find((c) => c.slug === d.category)?.name} · {d.intro}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
