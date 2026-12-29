import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChefHat, Code, Coins, GraduationCap, Headset, Home, KeyRound, Megaphone, Scale, Search, ShoppingCart, Stethoscope, type LucideIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { categories } from "@/data/catalog";
import { pageHead } from "@/lib/page-head";
import { usePrefs, type AgentDraft } from "@/lib/prefs";
import { agentNameProblem, linkProblem } from "@/lib/rules";

export const Route = createFileRoute("/creator")({
  head: () => ({
    meta: [...pageHead("Creator Studio — Software Vala™", "Submit your own AI agent to the Software Vala marketplace in a few guided steps.").meta, { name: "robots", content: "noindex" }],
  }),
  component: Creator,
});

const avatarRoles: { key: string; label: string; icon: LucideIcon }[] = [
  { key: "education", label: "Education / Coaching", icon: GraduationCap },
  { key: "seo", label: "SEO / Marketing", icon: Search },
  { key: "social", label: "Social Media / Video", icon: Megaphone },
  { key: "hotel", label: "Hotel / Travel", icon: KeyRound },
  { key: "health", label: "Healthcare / Hospital", icon: Stethoscope },
  { key: "retail", label: "POS, Retail / Inventory", icon: ShoppingCart },
  { key: "finance", label: "Finance / Banking", icon: Coins },
  { key: "realestate", label: "Real Estate", icon: Home },
  { key: "legal", label: "Legal", icon: Scale },
  { key: "restaurant", label: "Restaurant", icon: ChefHat },
  { key: "software", label: "Software Dev / Data", icon: Code },
  { key: "support", label: "HR / Support", icon: Headset },
];

const STEPS = ["Name", "Avatar", "About", "Price & links", "Review"];
const empty = { name: "", category: "", avatarRole: "", intro: "", capabilities: "", monthly: "", yearly: "", website: "", social: "" };

function Creator() {
  const { drafts, saveDraft, removeDraft } = usePrefs();
  const [step, setStep] = useState(0);
  const [f, setF] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const set = (k: keyof typeof empty) => (v: string) => setF((p) => ({ ...p, [k]: v }));

  const problem = (): string | null => {
    if (step === 0) return agentNameProblem(f.name) ?? (f.category ? null : "Please choose a category.");
    if (step === 1) return f.avatarRole ? null : "Please pick an avatar style.";
    if (step === 2) {
      if (f.intro.trim().length < 10) return "Please write a short intro.";
      return f.capabilities.trim() ? null : "Please list at least one thing your agent can do.";
    }
    if (step === 3) return linkProblem("Website", f.website) ?? linkProblem("Social link", f.social);
    return null;
  };

  const next = () => {
    const p = problem();
    if (p) toast.error(p);
    else setStep((s) => s + 1);
  };

  const submit = (status: AgentDraft["status"]) => {
    saveDraft({
      id: editingId ?? `${Date.now()}`,
      name: f.name.trim(),
      category: f.category,
      avatarRole: f.avatarRole,
      intro: f.intro.trim(),
      capabilities: f.capabilities.split("\n").map((c) => c.trim()).filter(Boolean),
      monthly: f.monthly.trim(),
      yearly: f.yearly.trim(),
      website: f.website.trim(),
      social: f.social.trim(),
      status,
    });
    toast.success(status === "Draft" ? "Draft saved on this device." : "Saved as “Sent for review” on this device.");
    setF(empty);
    setEditingId(null);
    setStep(0);
  };

  const edit = (d: AgentDraft) => {
    setF({
      name: d.name,
      category: d.category,
      avatarRole: d.avatarRole,
      intro: d.intro,
      capabilities: d.capabilities.join("\n"),
      monthly: d.monthly,
      yearly: d.yearly,
      website: d.website,
      social: d.social,
    });
    setEditingId(d.id);
    setStep(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setF(empty);
    setEditingId(null);
    setStep(0);
  };

  const catName = categories.find((c) => c.slug === f.category)?.name ?? "";

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Creator Studio</h1>
      <p className="mt-1 text-muted-foreground">Add your agent in 5 small steps.</p>
      {editingId ? (
        <p className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-primary bg-accent px-4 py-2 text-sm font-semibold">
          <span className="min-w-0 truncate">Editing {f.name || "your agent"}</span>
          <button type="button" onClick={cancelEdit} className="shrink-0 text-primary hover:underline">Cancel</button>
        </p>
      ) : null}

      <ol className="mt-6 flex gap-1" aria-label="Steps">
        {STEPS.map((s, i) => (
          <li key={s} aria-current={i === step ? "step" : undefined} className="min-w-0 flex-1">
            <span className={`block h-1.5 rounded-full ${i <= step ? "bg-pumpkin" : "bg-secondary"}`} />
            <span className={`mt-1 block truncate text-xs ${i === step ? "font-bold text-foreground" : "text-muted-foreground"}`}>{s}</span>
          </li>
        ))}
      </ol>

      <section className="mt-5 rounded-3xl border border-border bg-card p-5 sm:p-7">
        {step === 0 ? (
          <div className="space-y-4">
            <div>
              <Label htmlFor="agent-name">Agent name</Label>
              <Input id="agent-name" value={f.name} onChange={(e) => set("name")(e.target.value)} placeholder="e.g. ShopHelper" maxLength={24} className="mt-1 h-12 text-base" />
            </div>
            <div>
              <Label htmlFor="agent-category">Category</Label>
              <Select value={f.category} onValueChange={set("category")}>
                <SelectTrigger id="agent-category" className="mt-1 h-12 text-base"><SelectValue placeholder="Choose one" /></SelectTrigger>
                <SelectContent>
                  {categories.map((c) => <SelectItem key={c.slug} value={c.slug}>{c.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
        ) : null}

        {step === 1 ? (
          <div>
            <p className="font-semibold">Pick the avatar that matches your agent's job</p>
            <p className="text-sm text-muted-foreground">Our team draws a unique friendly robot in this style for every agent.</p>
            <div role="radiogroup" aria-label="Avatar style" className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {avatarRoles.map((r) => (
                <button key={r.key} type="button" role="radio" aria-checked={f.avatarRole === r.key} onClick={() => set("avatarRole")(r.key)}
                  className={`flex flex-col items-center gap-2 rounded-2xl border-2 p-3 text-center text-sm font-semibold ${f.avatarRole === r.key ? "border-primary bg-accent" : "border-border bg-background"}`}>
                  <r.icon className="h-7 w-7 text-primary" />
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="space-y-4">
            <div>
              <Label htmlFor="agent-intro">Short intro</Label>
              <Textarea id="agent-intro" value={f.intro} onChange={(e) => set("intro")(e.target.value)} maxLength={140} placeholder="One sentence about what your agent does." className="mt-1 text-base" />
            </div>
            <div>
              <Label htmlFor="agent-caps">What it can do (one per line)</Label>
              <Textarea id="agent-caps" value={f.capabilities} onChange={(e) => set("capabilities")(e.target.value)} rows={4} placeholder={"Answers customer questions\nBooks appointments"} className="mt-1 text-base" />
              <p className="mt-1 text-xs text-muted-foreground">List only what your agent can really do.</p>
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="agent-monthly">Monthly price (₹)</Label>
              <Input id="agent-monthly" inputMode="numeric" value={f.monthly} onChange={(e) => set("monthly")(e.target.value.replace(/\D/g, ""))} placeholder="0 for free" className="mt-1 h-12 text-base" />
            </div>
            <div>
              <Label htmlFor="agent-yearly">Yearly price (₹)</Label>
              <Input id="agent-yearly" inputMode="numeric" value={f.yearly} onChange={(e) => set("yearly")(e.target.value.replace(/\D/g, ""))} placeholder="0 for free" className="mt-1 h-12 text-base" />
            </div>
            <div>
              <Label htmlFor="agent-web">Website</Label>
              <Input id="agent-web" type="url" value={f.website} onChange={(e) => set("website")(e.target.value)} placeholder="https://" maxLength={200} className="mt-1 h-12 text-base" />
            </div>
            <div>
              <Label htmlFor="agent-social">Social link</Label>
              <Input id="agent-social" value={f.social} onChange={(e) => set("social")(e.target.value)} placeholder="https://" maxLength={200} className="mt-1 h-12 text-base" />
            </div>
          </div>
        ) : null}

        {step === 4 ? (
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2">
            <dt className="text-muted-foreground">Name</dt><dd className="font-bold">{f.name}</dd>
            <dt className="text-muted-foreground">Category</dt><dd>{catName}</dd>
            <dt className="text-muted-foreground">Avatar</dt><dd>{avatarRoles.find((r) => r.key === f.avatarRole)?.label}</dd>
            <dt className="text-muted-foreground">Intro</dt><dd>{f.intro}</dd>
            <dt className="text-muted-foreground">Can do</dt><dd className="whitespace-pre-line">{f.capabilities}</dd>
            <dt className="text-muted-foreground">Price</dt><dd>₹{f.monthly || 0}/month · ₹{f.yearly || 0}/year</dd>
            <dt className="text-muted-foreground">Links</dt><dd className="break-all">{[f.website, f.social].filter(Boolean).join(" · ") || "—"}</dd>
          </dl>
        ) : null}

        <div className="mt-6 flex flex-wrap gap-3">
          {step > 0 ? <Button variant="secondary" onClick={() => setStep((s) => s - 1)} className="h-12 rounded-full px-6 text-base font-bold">Back</Button> : null}
          {step < 4 ? (
            <Button onClick={next} className="h-12 flex-1 rounded-full text-base font-bold">Next</Button>
          ) : (
            <>
              <Button variant="outline" onClick={() => submit("Draft")} className="h-12 flex-1 rounded-full bg-transparent text-base font-bold">Save as draft</Button>
              <Button onClick={() => submit("Sent for review")} className="h-12 flex-1 rounded-full bg-pumpkin text-base font-bold text-ink hover:bg-pumpkin/90">Send for review</Button>
            </>
          )}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold">Your agents</h2>
        <p className="text-xs text-muted-foreground">Preview: kept on this device until the live marketplace is connected.</p>
        {drafts.length === 0 ? (
          <p className="mt-3 rounded-2xl border border-border bg-card p-4 text-muted-foreground">Nothing here yet.</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {drafts.map((d) => (
              <li key={d.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border bg-card p-4">
                <span className="min-w-0">
                  <span className="block truncate font-bold">{d.name}</span>
                  <span className="block truncate text-sm text-muted-foreground">{categories.find((c) => c.slug === d.category)?.name} · {d.status}</span>
                </span>
                <span className="flex shrink-0 items-center gap-1">
                  {d.status === "Draft" || d.status === "Needs changes" ? (
                    <Button variant="ghost" size="sm" onClick={() => edit(d)} aria-label={`Edit ${d.name}`}>Edit</Button>
                  ) : null}
                  <Button
                    variant="ghost"
                    size="sm"
                    aria-label={`Remove ${d.name}`}
                    onClick={() => {
                      removeDraft(d.id);
                      if (editingId === d.id) cancelEdit();
                    }}
                  >
                    Remove
                  </Button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
