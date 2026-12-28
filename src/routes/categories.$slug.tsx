import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { AgentCard } from "@/components/site/AgentCard";
import { ErrorCard, MissingCard } from "@/components/site/RouteStates";
import { SampleTag } from "@/components/site/SampleTag";
import { agentsIn, getCategory } from "@/data/catalog";

export const Route = createFileRoute("/categories/$slug")({
  loader: ({ params }) => {
    const category = getCategory(params.slug);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    const c = loaderData?.category;
    if (!c) return { meta: [{ title: "Category — Software Vala™" }, { name: "robots", content: "noindex" }] };
    const title = `${c.name} AI Agents — Software Vala™`;
    return {
      meta: [
        { title },
        { name: "description", content: c.blurb },
        { property: "og:title", content: title },
        { property: "og:description", content: c.blurb },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CategoryPage,
  notFoundComponent: () => <MissingCard what="category" />,
  errorComponent: ErrorCard,
});

function CategoryPage() {
  const { category } = Route.useLoaderData();
  const list = agentsIn(category.slug);
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8">
      <Link to="/categories" className="text-sm font-semibold text-primary hover:underline">
        ← All categories
      </Link>
      <div className="mt-3 rounded-3xl border border-border bg-hero p-6 sm:p-10">
        <div className="flex items-center gap-2">
          <h1 className="text-4xl font-extrabold sm:text-5xl">{category.name}</h1>
          <SampleTag />
        </div>
        <p className="mt-2 max-w-xl text-lg text-foreground/85">{category.blurb}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {category.capabilities.map((cap) => (
            <li key={cap} className="rounded-full bg-background/50 px-3 py-1 text-sm text-foreground">
              {cap}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {list.map((a) => (
          <AgentCard key={a.id} agent={a} eager className="w-full sm:w-full" />
        ))}
      </div>
    </main>
  );
}
