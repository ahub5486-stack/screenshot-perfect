import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, Heart, MessageCircle, PlayCircle } from "lucide-react";

import { AgentCard } from "@/components/site/AgentCard";
import { Price } from "@/components/site/Price";
import { ErrorCard, MissingCard } from "@/components/site/RouteStates";
import { SampleTag } from "@/components/site/SampleTag";
import { Button } from "@/components/ui/button";
import { agentsIn, getAgent, getCategory, SAMPLE_CREATOR } from "@/data/catalog";
import { LANGUAGES } from "@/lib/i18n";
import { usePrefs } from "@/lib/prefs";

export const Route = createFileRoute("/agents/$agentId/")({
  loader: ({ params }) => {
    const agent = getAgent(params.agentId);
    if (!agent) throw notFound();
    return { agent };
  },
  head: ({ loaderData }) => {
    const a = loaderData?.agent;
    if (!a) return { meta: [{ title: "Agent — Software Vala™" }, { name: "robots", content: "noindex" }] };
    const title = `${a.name} — ${a.categoryName} AI Agent | Software Vala™`;
    return {
      meta: [
        { title },
        { name: "description", content: a.intro },
        { property: "og:title", content: title },
        { property: "og:description", content: a.intro },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: AgentProfile,
  notFoundComponent: () => <MissingCard what="agent" />,
  errorComponent: ErrorCard,
});

function AgentProfile() {
  const { agent } = Route.useLoaderData();
  const { t, saved, toggleSaved } = usePrefs();
  const category = getCategory(agent.categorySlug);
  const isSaved = saved.includes(agent.id);
  const others = agentsIn(agent.categorySlug).filter((a) => a.id !== agent.id);

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8">
      <Link to="/categories/$slug" params={{ slug: agent.categorySlug }} className="text-sm font-semibold text-primary hover:underline">
        ← {agent.categoryName}
      </Link>

      <section className="mt-3 grid gap-6 rounded-3xl border border-border bg-card p-5 sm:grid-cols-[16rem_minmax(0,1fr)] sm:p-8">
        <img
          src={agent.avatar}
          alt={`${agent.name}, ${agent.categoryName} agent`}
          width={320}
          height={320}
          fetchPriority="high"
          className="mx-auto aspect-square w-48 rounded-3xl border border-border object-cover sm:w-full"
        />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-4xl font-extrabold sm:text-5xl">{agent.name}</h1>
            <SampleTag />
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Agent ID <span className="font-mono font-semibold text-foreground">{agent.agentId}</span> · {agent.categoryName}
          </p>
          <p className="mt-3 text-lg text-foreground/90">{agent.intro}</p>

          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            <Button asChild size="lg" className="h-14 rounded-full text-base font-bold">
              <Link to="/agents/$agentId/talk" params={{ agentId: agent.id }}>
                <MessageCircle /> {t("talk")}
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="h-14 rounded-full text-base font-bold">
              <Link to="/agents/$agentId/talk" params={{ agentId: agent.id }} search={{ demo: true }}>
                <PlayCircle /> {t("demo")}
              </Link>
            </Button>
            <Button asChild size="lg" className="h-14 rounded-full bg-pumpkin text-base font-bold text-ink hover:bg-pumpkin/90">
              <Link to="/agents/$agentId/get" params={{ agentId: agent.id }}>
                {t("choosePlan")}
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              aria-pressed={isSaved}
              onClick={() => toggleSaved(agent.id)}
              className="h-14 rounded-full bg-transparent text-base font-bold"
            >
              <Heart className={isSaved ? "fill-pumpkin text-pumpkin" : ""} /> {isSaved ? t("saved") : t("save")}
            </Button>
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-border bg-card p-5">
          <h2 className="text-xl font-bold">What {agent.name} can do</h2>
          <ul className="mt-3 space-y-2">
            {category?.capabilities.map((cap) => (
              <li key={cap} className="grid grid-cols-[auto_minmax(0,1fr)] gap-2 text-foreground/90">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold">Price</h2>
            <SampleTag label="Sample price" />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-background p-4">
              <p className="text-sm text-muted-foreground">Monthly</p>
              <p className="mt-1 text-2xl font-extrabold text-pumpkin">
                <Price plan={agent.plan} billing="monthly" />
              </p>
            </div>
            <div className="rounded-xl bg-background p-4">
              <p className="text-sm text-muted-foreground">Yearly</p>
              <p className="mt-1 text-2xl font-extrabold text-pumpkin">
                <Price plan={agent.plan} billing="yearly" />
              </p>
              {agent.plan !== "free" ? <p className="mt-1 text-xs text-muted-foreground">2 months free</p> : null}
            </div>
          </div>

          <h2 className="mt-5 text-xl font-bold">Languages</h2>
          <ul className="mt-2 flex flex-wrap gap-2">
            {agent.languages.map((code) => (
              <li key={code} className="rounded-full bg-secondary px-3 py-1 text-sm font-semibold">
                {code} <span className="font-normal text-muted-foreground">{LANGUAGES.find((l) => l.code === code)?.name}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted-foreground">Only the languages this agent really supports are listed.</p>
        </section>
      </div>

      <section className="mt-6 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border bg-card p-5">
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">Made by</p>
          <p className="truncate text-lg font-bold">{SAMPLE_CREATOR.name}</p>
          <p className="text-xs text-muted-foreground">{SAMPLE_CREATOR.note}</p>
        </div>
        <a href={SAMPLE_CREATOR.website} target="_blank" rel="noreferrer" className="shrink-0 rounded-full border border-input px-4 py-2 text-sm font-semibold text-primary hover:bg-accent">
          Website
        </a>
      </section>

      {others.length > 0 ? (
        <section className="mt-8">
          <h2 className="text-xl font-bold">More in {agent.categoryName}</h2>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {others.map((a) => (
              <AgentCard key={a.id} agent={a} className="w-full sm:w-full" />
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
