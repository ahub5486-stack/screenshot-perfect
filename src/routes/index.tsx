import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

import ayraFace from "@/assets/ayra-face.webp.asset.json";
import { AgentCard } from "@/components/site/AgentCard";
import { HeroBanner } from "@/components/site/HeroBanner";
import { SampleTag } from "@/components/site/SampleTag";
import { Slider } from "@/components/site/Slider";
import { agents, agentsIn, categories, discoveryRows } from "@/data/catalog";
import { usePrefs } from "@/lib/prefs";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Software Vala™ — AI Agent Marketplace" },
      { name: "description", content: "Browse friendly AI agents for education, hotels, healthcare, retail and 44 more business areas. Talk to one, try a demo, pick a plan." },
      { property: "og:title", content: "Software Vala™ — AI Agent Marketplace" },
      { property: "og:description", content: "Browse friendly AI agents for 48 business areas. Talk to one, try a demo, pick a plan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const quickPicks = ["education-e-learning", "hotel-hospitality", "healthcare-hospital", "e-commerce-retail", "restaurant-food", "real-estate-property"];

function Index() {
  const { t } = usePrefs();
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-5 sm:py-8">
      <h1 className="sr-only">Software Vala AI Agent Marketplace</h1>
      <HeroBanner />

      <section className="mt-6 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl surface p-4 sm:p-5">
        <img
          src={ayraFace.url}
          alt="AYRA, Software Vala's main AI"
          width={480}
          height={480}
          loading="lazy"
          decoding="async"
          className="h-16 w-16 shrink-0 rounded-full border-2 border-primary object-cover object-top sm:h-20 sm:w-20"
        />
        <div className="min-w-0">
          <p className="text-base font-semibold text-foreground sm:text-lg">
            Hi, I'm AYRA. What kind of business do you have?
          </p>
          <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto">
            {quickPicks.map((slug) => {
              const c = categories.find((x) => x.slug === slug);
              return c ? (
                <Link
                  key={slug}
                  to="/categories/$slug"
                  params={{ slug }}
                  className="shrink-0 rounded-full bg-secondary px-3 py-1.5 text-sm font-semibold text-foreground hover:bg-primary hover:text-primary-foreground"
                >
                  {c.name}
                </Link>
              ) : null;
            })}
            <Link to="/categories" className="shrink-0 rounded-full border border-input px-3 py-1.5 text-sm font-semibold text-primary hover:bg-accent">
              All {categories.length} →
            </Link>
          </div>
        </div>
      </section>

      {discoveryRows.map((row, r) => {
        const list = agents.filter(row.pick);
        return (
          <section key={row.key} className="mt-9">
            <div className="mb-2 flex items-center gap-2">
              <h2 className="text-xl font-bold sm:text-2xl">{row.title}</h2>
              <SampleTag />
            </div>
            <Slider label={row.title}>
              {list.map((a) => (
                <div role="listitem" key={a.id} className="shrink-0">
                  <AgentCard agent={a} eager={r === 0} />
                </div>
              ))}
            </Slider>
          </section>
        );
      })}

      <section className="mt-12">
        <div className="flex items-end justify-between gap-3">
          <h2 className="text-2xl font-bold sm:text-3xl">Browse by category</h2>
          <Link to="/categories" className="shrink-0 text-sm font-semibold text-primary hover:underline">
            {t("viewAll")}
          </Link>
        </div>
        <div className="mt-4 grid gap-x-8 gap-y-6 xl:grid-cols-2">
          {categories.map((c) => (
            <div key={c.slug} className="lazy-section min-w-0">
              <div className="mb-1 flex items-center justify-between gap-3">
                <h3 className="truncate text-lg font-bold">{c.name}</h3>
                <Link
                  to="/categories/$slug"
                  params={{ slug: c.slug }}
                  className="flex shrink-0 items-center text-sm font-semibold text-primary hover:underline"
                  aria-label={`View all ${c.name} agents`}
                >
                  {t("viewAll")}
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
              <Slider label={`${c.name} agents`}>
                {agentsIn(c.slug).map((a) => (
                  <div role="listitem" key={a.id} className="shrink-0">
                    <AgentCard agent={a} />
                  </div>
                ))}
              </Slider>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
