import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";

import { AgentCard } from "@/components/site/AgentCard";
import { SampleTag } from "@/components/site/SampleTag";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { agents, categories, getCategory } from "@/data/catalog";

type ExploreSearch = { q?: string; cat?: string; price?: string };

export const Route = createFileRoute("/explore")({
  validateSearch: (s: Record<string, unknown>): ExploreSearch => {
    const out: ExploreSearch = {};
    const q = s["q"];
    const cat = s["cat"];
    const price = s["price"];
    if (typeof q === "string" && q) out.q = q;
    if (typeof cat === "string" && cat) out.cat = cat;
    if (typeof price === "string" && price) out.price = price;
    return out;
  },
  head: () => ({
    meta: [
      { title: "Explore AI Agents — Software Vala™" },
      { name: "description", content: "Search and filter every AI agent on Software Vala by business area and price." },
      { property: "og:title", content: "Explore AI Agents — Software Vala™" },
      { property: "og:description", content: "Search and filter every AI agent on Software Vala by business area and price." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Explore,
});

const prices = [
  { key: "all", label: "All" },
  { key: "free", label: "Free" },
  { key: "paid", label: "Paid" },
];

function Explore() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const q = search.q ?? "";
  const price = search.price === "free" || search.price === "paid" ? search.price : "all";
  const cat = search.cat && getCategory(search.cat) ? search.cat : "all";

  const set = (patch: ExploreSearch, drop: (keyof ExploreSearch)[] = []) =>
    void navigate({
      to: ".",
      replace: true,
      search: (prev) => {
        const next: ExploreSearch = { ...prev, ...patch };
        for (const k of drop) delete next[k];
        return next;
      },
    });

  const needle = q.trim().toLowerCase();
  const list = agents.filter((a) => {
    if (cat !== "all" && a.categorySlug !== cat) return false;
    if (price === "free" && a.plan !== "free") return false;
    if (price === "paid" && a.plan === "free") return false;
    if (!needle) return true;
    const c = getCategory(a.categorySlug);
    const hay = `${a.name} ${a.categoryName} ${a.intro} ${c?.blurb ?? ""} ${c?.capabilities.join(" ") ?? ""}`.toLowerCase();
    return hay.includes(needle);
  });

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8">
      <div className="flex items-center gap-2">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Explore Agents</h1>
        <SampleTag />
      </div>
      <p className="mt-1 text-muted-foreground">Pick a helper for your business. Tap any card to meet it.</p>

      <div className="mt-5 grid gap-3 sm:grid-cols-[minmax(0,1fr)_14rem_auto]">
        <label className="relative block">
          <span className="sr-only">Search agents</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={q}
            onChange={(e) => (e.target.value ? set({ q: e.target.value }) : set({}, ["q"]))}
            placeholder="Try “hotel”, “billing” or “SEO”"
            className="h-12 w-full rounded-full border border-input bg-card pl-12 pr-4 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          />
        </label>
        <Select value={cat} onValueChange={(v) => (v === "all" ? set({}, ["cat"]) : set({ cat: v }))}>
          <SelectTrigger aria-label="Category" className="h-12 rounded-full bg-card px-4 text-base">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {categories.map((c) => (
              <SelectItem key={c.slug} value={c.slug}>
                {c.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div role="group" aria-label="Price" className="flex h-12 items-center gap-1 rounded-full border border-input bg-card p-1">
          {prices.map((p) => (
            <button
              key={p.key}
              type="button"
              aria-pressed={price === p.key}
              onClick={() => (p.key === "all" ? set({}, ["price"]) : set({ price: p.key }))}
              className={`h-full flex-1 rounded-full px-4 text-sm font-semibold ${price === p.key ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-5 text-sm text-muted-foreground" aria-live="polite">
        {list.length} {list.length === 1 ? "agent" : "agents"}
      </p>
      {list.length > 0 ? (
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {list.map((a, i) => (
            <AgentCard key={a.id} agent={a} eager={i < 6} className="w-full sm:w-full" />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-border bg-card p-8 text-center">
          <p className="text-lg font-semibold">No agent matches that yet.</p>
          <p className="mt-1 text-muted-foreground">Try a simpler word, or clear the filters.</p>
          <button type="button" onClick={() => void navigate({ to: ".", search: {} })} className="mt-4 rounded-full bg-primary px-5 py-2 font-semibold text-primary-foreground">
            Clear filters
          </button>
        </div>
      )}
    </main>
  );
}
