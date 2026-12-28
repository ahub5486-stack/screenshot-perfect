import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, Download, MapPin, PartyPopper } from "lucide-react";

import { GoogleButton } from "@/components/site/GoogleButton";
import { ErrorCard, MissingCard } from "@/components/site/RouteStates";
import { Button } from "@/components/ui/button";
import { getAgent } from "@/data/catalog";
import { myAgentApi } from "@/lib/myagent-config";
import { usePrefs } from "@/lib/prefs";
import { formatPrice, priceFor, type Billing } from "@/lib/pricing";

export const Route = createFileRoute("/agents/$agentId/get")({
  loader: ({ params }) => {
    const agent = getAgent(params.agentId);
    if (!agent) throw notFound();
    return { agent };
  },
  head: ({ loaderData }) => {
    const a = loaderData?.agent;
    if (!a) return { meta: [{ title: "Choose Plan — Software Vala™" }, { name: "robots", content: "noindex" }] };
    const title = `Get ${a.name} — Choose Plan | Software Vala™`;
    const description = `Choose a plan for ${a.name} and get started in a few taps with MyAgent.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: GetAgent,
  notFoundComponent: () => <MissingCard what="agent" />,
  errorComponent: ErrorCard,
});

const STEPS = ["Choose Plan", "Download MyAgent", "Continue with Google", "Allow Location", "Ready!"];

function GetAgent() {
  const { agent } = Route.useLoaderData();
  const { currency } = usePrefs();
  const [step, setStep] = useState(0);
  const [billing, setBilling] = useState<Billing>("monthly");
  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const options: Billing[] = ["monthly", "yearly"];

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8">
      <Link to="/agents/$agentId" params={{ agentId: agent.id }} className="text-sm font-semibold text-primary hover:underline">
        ← Back to {agent.name}
      </Link>
      <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
        <img src={agent.avatar} alt="" width={320} height={320} className="h-16 w-16 rounded-2xl object-cover" />
        <h1 className="text-3xl font-extrabold">Get {agent.name}</h1>
      </div>

      <ol className="mt-6 flex items-center gap-1" aria-label="Steps">
        {STEPS.map((label, i) => (
          <li key={label} aria-current={i === step ? "step" : undefined} className="flex min-w-0 flex-1 flex-col items-center gap-1">
            <span className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${i < step ? "bg-primary text-primary-foreground" : i === step ? "bg-pumpkin text-ink" : "bg-secondary text-muted-foreground"}`}>
              {i < step ? <Check className="h-4 w-4" /> : i + 1}
            </span>
            <span className={`hidden max-w-full truncate text-xs sm:block ${i === step ? "font-bold text-foreground" : "text-muted-foreground"}`}>{label}</span>
          </li>
        ))}
      </ol>

      <section className="mt-6 rounded-3xl border border-border bg-card p-6 sm:p-8">
        <p className="text-sm font-semibold text-pumpkin">Step {step + 1} of {STEPS.length}</p>
        <h2 className="mt-1 text-2xl font-extrabold">{STEPS[step]}</h2>

        {step === 0 ? (
          <div className="mt-4">
            <div role="radiogroup" aria-label="Plan" className="grid gap-3 sm:grid-cols-2">
              {options.map((b) => (
                <button
                  key={b}
                  type="button"
                  role="radio"
                  aria-checked={billing === b}
                  onClick={() => setBilling(b)}
                  className={`rounded-2xl border-2 p-4 text-left ${billing === b ? "border-primary bg-accent" : "border-border bg-background"}`}
                >
                  <span className="block text-sm font-semibold capitalize text-muted-foreground">{b}</span>
                  <span className="mt-1 block text-3xl font-extrabold text-pumpkin">
                    {formatPrice(priceFor(agent.plan, b, currency), currency)}
                  </span>
                  {b === "yearly" && agent.plan !== "free" ? <span className="text-xs text-muted-foreground">2 months free</span> : null}
                </button>
              ))}
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Sample price. Nothing is charged on this page — you pay safely inside MyAgent.
            </p>
            <Button onClick={next} className="mt-5 h-12 w-full rounded-full text-base font-bold">
              Continue
            </Button>
          </div>
        ) : null}

        {step === 1 ? (
          <div className="mt-4">
            <p className="text-foreground/90">MyAgent is the free app where {agent.name} lives. One tap and it sets itself up.</p>
            <Button asChild className="mt-5 h-14 w-full rounded-full bg-pumpkin text-base font-bold text-ink hover:bg-pumpkin/90">
              <a href={myAgentApi.downloadUrl} target="_blank" rel="noreferrer">
                <Download /> Download MyAgent
              </a>
            </Button>
            <Button onClick={next} variant="secondary" className="mt-3 h-12 w-full rounded-full text-base font-bold">
              I have MyAgent — Next
            </Button>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="mt-4">
            <p className="text-foreground/90">Sign in with your Google account. No new password to remember.</p>
            <div className="mt-5 flex justify-center">
              <GoogleButton />
            </div>
            <p className="mt-3 text-center text-xs text-muted-foreground">Opens MyAgent, where sign-in happens.</p>
            <Button onClick={next} variant="secondary" className="mt-5 h-12 w-full rounded-full text-base font-bold">
              Next
            </Button>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="mt-4">
            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
              <MapPin className="h-8 w-8 shrink-0 text-primary" />
              <p className="text-foreground/90">
                MyAgent will ask to use your location, so it can show what is available in your area. Just tap{" "}
                <strong>Allow</strong>.
              </p>
            </div>
            <Button onClick={next} className="mt-5 h-12 w-full rounded-full text-base font-bold">
              Got it
            </Button>
          </div>
        ) : null}

        {step === 4 ? (
          <div className="mt-4 text-center">
            <PartyPopper className="mx-auto h-12 w-12 text-pumpkin" />
            <p className="mt-3 text-foreground/90">
              That's all the steps. Finish them in MyAgent and {agent.name} will be ready to work for you.
            </p>
            <Button asChild className="mt-5 h-14 w-full rounded-full bg-pumpkin text-base font-bold text-ink hover:bg-pumpkin/90">
              <a href={myAgentApi.downloadUrl} target="_blank" rel="noreferrer">
                Open MyAgent
              </a>
            </Button>
            <Button asChild variant="secondary" className="mt-3 h-12 w-full rounded-full text-base font-bold">
              <Link to="/my-agents">Go to My Agents</Link>
            </Button>
          </div>
        ) : null}

        {step > 0 && step < 4 ? (
          <button type="button" onClick={() => setStep((s) => s - 1)} className="mt-4 w-full text-sm font-semibold text-muted-foreground hover:text-foreground">
            ← Back
          </button>
        ) : null}
      </section>
    </main>
  );
}
