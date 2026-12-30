import { createFileRoute, Link } from "@tanstack/react-router";

import { agentsIn, categories } from "@/data/catalog";

export const Route = createFileRoute("/categories/")({
  head: () => ({
    meta: [
      { title: "All 48 Categories — Software Vala™" },
      { name: "description", content: "AI agents for 48 business areas, from education and hotels to retail, finance and farming." },
      { property: "og:title", content: "All 48 Categories — Software Vala™" },
      { property: "og:description", content: "AI agents for 48 business areas, from education and hotels to retail, finance and farming." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Categories,
});

function Categories() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Categories</h1>
      <p className="mt-1 text-muted-foreground">Choose your kind of business.</p>
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c, i) => (
          <Link
            key={c.slug}
            to="/categories/$slug"
            params={{ slug: c.slug }}
            className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl surface p-4 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-glow"
          >
            <div className="min-w-0">
              <h2 className="truncate text-lg font-bold text-foreground group-hover:text-primary">{c.name}</h2>
              <p className="line-clamp-2 text-sm text-muted-foreground">{c.blurb}</p>
            </div>
            <div className="flex shrink-0 -space-x-4">
              {agentsIn(c.slug).slice(0, 3).map((a) => (
                <img
                  key={a.id}
                  src={a.avatar}
                  alt=""
                  width={320}
                  height={320}
                  loading={i < 6 ? "eager" : "lazy"}
                  decoding="async"
                  className="h-14 w-14 rounded-full border-2 border-card object-cover"
                />
              ))}
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
