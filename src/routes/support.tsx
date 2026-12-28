import { createFileRoute, Link } from "@tanstack/react-router";

import ayraFace from "@/assets/ayra-face.webp.asset.json";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { myAgentApi } from "@/lib/myagent-config";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/support")({
  head: () => pageHead("Help & Support — Software Vala™", "Simple answers about getting an agent, one-tap setup, billing and renewals."),
  component: Support,
});

const groups: { title: string; items: [string, string][] }[] = [
  {
    title: "Getting started",
    items: [
      ["What is an AI agent?", "A friendly helper that answers questions and does small jobs for your business, day and night."],
      ["How do I try one?", "Open any agent and tap “Talk to Agent” or “Try Demo”. It is free to look around."],
      ["Why do I see “Sample” tags?", "The agents and prices shown now are samples. The tags go away when the live marketplace is connected."],
    ],
  },
  {
    title: "One-tap install",
    items: [
      ["How do I set up my agent?", "Tap “Choose Plan”, then “Download MyAgent”. Continue with Google, allow location, and you're ready."],
      ["Do I need to type any codes?", "No. There are no codes or keys to copy. MyAgent sets everything up for you."],
      ["Why does it ask for my location?", "So MyAgent can show what is available in your area."],
    ],
  },
  {
    title: "Billing & renewals",
    items: [
      ["How do I pay?", "You pay safely inside MyAgent. Nothing is charged on this website."],
      ["Monthly or yearly?", "You can pick either. Yearly gives you 2 months free."],
      ["Where are my receipts?", "In My Agents, under “Renew / Billing History”, once you have a plan."],
    ],
  },
  {
    title: "Language & voice",
    items: [
      ["Which languages work?", "Each agent card shows the languages that agent really supports, like EN • HI."],
      ["Can I talk instead of typing?", "Yes. Tap the mic in a chat, check the words, then send. Speaking and hearing replies aloud is an Optional Voice Add-on."],
    ],
  },
];

function Support() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
        <img src={ayraFace.url} alt="AYRA, Software Vala's main AI" width={480} height={480} className="h-20 w-20 rounded-full border-2 border-primary object-cover object-top" />
        <div className="min-w-0">
          <h1 className="text-3xl font-extrabold sm:text-4xl">Help & Support</h1>
          <p className="mt-1 text-muted-foreground">Hi, I'm AYRA. Here are quick, simple answers.</p>
        </div>
      </div>

      {groups.map((g) => (
        <section key={g.title} className="mt-8">
          <h2 className="text-xl font-bold">{g.title}</h2>
          <Accordion type="single" collapsible className="mt-2 rounded-2xl border border-border bg-card px-4">
            {g.items.map(([q, a]) => (
              <AccordionItem key={q} value={q} className="last:border-b-0">
                <AccordionTrigger className="text-left text-base font-semibold">{q}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      ))}

      <section className="mt-8 rounded-3xl border border-border bg-hero p-6 text-center">
        <h2 className="text-2xl font-extrabold">Still need help?</h2>
        <p className="mt-1 text-foreground/85">Our team will help you with setup, billing or renewals.</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <Button asChild className="h-12 rounded-full bg-pumpkin px-6 text-base font-bold text-ink hover:bg-pumpkin/90">
            <a href={myAgentApi.downloadUrl} target="_blank" rel="noreferrer">Contact support</a>
          </Button>
          <Button asChild variant="secondary" className="h-12 rounded-full px-6 text-base font-bold">
            <Link to="/explore">Back to agents</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
