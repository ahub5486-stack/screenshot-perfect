import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

import { getAgent, heroPods } from "@/data/catalog";
import { SampleTag } from "@/components/site/SampleTag";
import { Button } from "@/components/ui/button";
import { usePrefs } from "@/lib/prefs";

const SLIDE_MS = 5000;

export function HeroBanner() {
  const { t } = usePrefs();
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [reduced, setReduced] = useState(true);
  const count = heroPods.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const playing = !stopped && !hovered && !reduced;

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), SLIDE_MS);
    return () => window.clearInterval(id);
  }, [playing, count]);

  const go = (d: number) => setIndex((i) => (i + d + count) % count);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Top business areas"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden rounded-3xl border border-border bg-hero shadow-glow"
    >
      <div className="relative h-[28rem] sm:h-[24rem]">
        {heroPods.map((pod, i) => {
          const agent = getAgent(pod.agentId);
          const active = i === index;
          return (
            <div
              key={pod.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}: ${pod.title}`}
              aria-hidden={!active}
              inert={!active}
              className={`absolute inset-0 grid grid-rows-[auto_minmax(0,1fr)] gap-2 p-6 pb-16 transition-opacity duration-700 ease-out sm:grid-cols-[minmax(0,1fr)_auto] sm:grid-rows-1 sm:items-center sm:gap-8 sm:p-10 sm:pb-10 lg:px-16 ${active ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-pumpkin">AI agents for</p>
                <h2 className="mt-2 text-4xl font-extrabold leading-none text-foreground sm:text-6xl lg:text-7xl">
                  {pod.title}
                </h2>
                <p className="mt-3 max-w-md text-base text-foreground/85 sm:text-lg">{pod.line}</p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Button asChild size="lg" className="h-12 rounded-full bg-pumpkin px-6 text-base font-bold text-ink hover:bg-pumpkin/90">
                    {pod.categorySlug ? (
                      <Link to="/categories/$slug" params={{ slug: pod.categorySlug }}>
                        See {pod.title} agents
                      </Link>
                    ) : (
                      <Link to="/explore" search={{ q: pod.query ?? pod.title }}>
                        See {pod.title} agents
                      </Link>
                    )}
                  </Button>
                  {agent ? (
                    <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-foreground/40 bg-transparent px-6 text-base font-semibold">
                      <Link to="/agents/$agentId/talk" params={{ agentId: agent.id }}>
                        {t("talk")}
                      </Link>
                    </Button>
                  ) : null}
                </div>
              </div>
              {agent ? (
                <Link
                  to="/agents/$agentId"
                  params={{ agentId: agent.id }}
                  className="relative mx-auto block aspect-square h-full max-h-40 overflow-hidden rounded-3xl border border-foreground/15 sm:max-h-72"
                >
                  <img
                    src={agent.avatar}
                    alt={`${agent.name}, ${pod.title} agent`}
                    width={320}
                    height={320}
                    loading={i === 0 ? "eager" : "lazy"}
                    fetchPriority={i === 0 ? "high" : "auto"}
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <SampleTag className="absolute left-1.5 top-1.5 sm:hidden" />
                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-background/80 px-3 py-1.5 text-sm font-bold sm:py-2">
                    <span className="min-w-0 truncate">{agent.name}</span>
                    <SampleTag className="hidden shrink-0 sm:inline-flex" />
                  </span>
                </Link>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="absolute bottom-3 left-6 flex items-center gap-2 sm:left-10 lg:left-16">
        <button
          type="button"
          onClick={() => setStopped((s) => !s)}
          aria-label={stopped ? "Play slides" : "Pause slides"}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-background/60 text-foreground hover:bg-background"
        >
          {stopped ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
        </button>
        <div className="flex items-center gap-1.5">
          {heroPods.map((pod, i) => (
            <button
              key={pod.title}
              type="button"
              aria-label={`Show ${pod.title}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-pumpkin" : "w-2 bg-foreground/40 hover:bg-foreground/70"}`}
            />
          ))}
        </div>
      </div>
      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => go(-1)}
        className="absolute left-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-background/60 text-foreground hover:bg-background lg:flex"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => go(1)}
        className="absolute right-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-background/60 text-foreground hover:bg-background lg:flex"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
      <div className="absolute bottom-3 right-4 flex gap-2 lg:hidden">
        <button type="button" aria-label="Previous slide" onClick={() => go(-1)} className="flex h-9 w-9 items-center justify-center rounded-full bg-background/60 text-foreground">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button type="button" aria-label="Next slide" onClick={() => go(1)} className="flex h-9 w-9 items-center justify-center rounded-full bg-background/60 text-foreground">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
