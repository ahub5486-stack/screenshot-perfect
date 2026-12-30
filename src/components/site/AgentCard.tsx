import { Link } from "@tanstack/react-router";

import type { Agent } from "@/data/catalog";
import { Price } from "@/components/site/Price";
import { SampleTag } from "@/components/site/SampleTag";
import { cn } from "@/lib/utils";

export function AgentCard({ agent, className, eager = false }: { agent: Agent; className?: string; eager?: boolean }) {
  return (
    <Link
      to="/agents/$agentId"
      params={{ agentId: agent.id }}
      className={cn(
        "group relative flex w-40 shrink-0 snap-start flex-col overflow-hidden rounded-xl surface transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-glow focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring sm:w-44",
        className,
      )}
    >
      <div className="relative aspect-square w-full bg-background">
        <img
          src={agent.avatar}
          alt={`${agent.name}, ${agent.categoryName} agent`}
          width={320}
          height={320}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover"
        />
        <SampleTag className="absolute left-2 top-2" />
        {agent.upcoming ? (
          <SampleTag label="Coming soon" className="absolute right-2 top-2 border-pumpkin text-pumpkin" />
        ) : null}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1 p-3">
        <h3 className="truncate text-base font-semibold text-foreground">{agent.name}</h3>
        <p className="truncate text-xs text-primary">{agent.categoryName}</p>
        <p className="line-clamp-2 min-h-8 text-xs leading-4 text-muted-foreground">{agent.intro}</p>
        <div className="mt-1 flex items-center justify-between gap-2">
          <span className="truncate text-sm font-bold text-pumpkin">
            <Price plan={agent.plan} />
          </span>
          <span className="shrink-0 text-[10px] font-semibold tracking-wide text-muted-foreground">
            {agent.languages.slice(0, 3).join(" • ")}
            {agent.languages.length > 3 ? " +" : ""}
          </span>
        </div>
      </div>
    </Link>
  );
}
