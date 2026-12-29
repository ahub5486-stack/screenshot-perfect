import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { categories } from "@/data/catalog";
import { pageHead } from "@/lib/page-head";
import { usePrefs, type AgentDraft } from "@/lib/prefs";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [...pageHead("Admin — Software Vala™", "Review agents submitted by creators.").meta, { name: "robots", content: "noindex" }],
  }),
  component: Admin,
});

function Admin() {
  const { role, drafts, ready, saveDraft } = usePrefs();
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
  const reviewed = drafts.filter((d) => d.status === "Approved" || d.status === "Needs changes");
  const decide = (d: AgentDraft, status: AgentDraft["status"]) => {
    saveDraft({ ...d, status });
    toast.success(status === "Approved" ? `${d.name} approved on this device.` : `${d.name} sent back to its creator.`);
  };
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
              {d.capabilities.length > 0 ? (
                <ul className="mt-2 list-disc pl-5 text-sm text-foreground/90">
                  {d.capabilities.map((c) => <li key={c}>{c}</li>)}
                </ul>
              ) : null}
              <p className="mt-2 text-sm text-muted-foreground">₹{d.monthly || 0}/month · ₹{d.yearly || 0}/year</p>
              {d.website || d.social ? (
                <p className="mt-1 break-all text-sm text-muted-foreground">{[d.website, d.social].filter(Boolean).join(" · ")}</p>
              ) : null}
              <div className="mt-3 flex flex-wrap gap-2">
                <Button onClick={() => decide(d, "Approved")} aria-label={`Approve ${d.name}`} className="rounded-full font-bold">Approve</Button>
                <Button variant="secondary" onClick={() => decide(d, "Needs changes")} aria-label={`Send back ${d.name}`} className="rounded-full font-bold">Send back</Button>
              </div>
            </li>
          ))}
        </ul>
      )}
      {reviewed.length > 0 ? (
        <section className="mt-8">
          <h2 className="text-xl font-bold">Reviewed</h2>
          <ul className="mt-3 space-y-2">
            {reviewed.map((d) => (
              <li key={d.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border bg-card p-4">
                <span className="min-w-0">
                  <span className="block truncate font-bold">{d.name}</span>
                  <span className="block truncate text-sm text-muted-foreground">{d.status}</span>
                </span>
                <Button variant="ghost" size="sm" onClick={() => saveDraft({ ...d, status: "Sent for review" })} aria-label={`Review ${d.name} again`}>Review again</Button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </main>
  );
}
