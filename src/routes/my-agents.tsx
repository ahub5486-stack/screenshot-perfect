import { createFileRoute, Link } from "@tanstack/react-router";
import { Download, Heart, LifeBuoy, Mic, ReceiptText, Zap } from "lucide-react";

import { LanguagePicker } from "@/components/site/LanguagePicker";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { agents } from "@/data/catalog";
import { myAgentApi } from "@/lib/myagent-config";
import { pageHead } from "@/lib/page-head";
import { usePrefs } from "@/lib/prefs";

export const Route = createFileRoute("/my-agents")({
  head: () => pageHead("My Agents — Software Vala™", "Your saved and active AI agents, billing, language and help in one simple place."),
  component: MyAgents,
});

const card = "rounded-3xl border border-border bg-card p-5";

function MyAgents() {
  const { saved, voiceAddon, setVoiceAddon, t } = usePrefs();
  const savedAgents = agents.filter((a) => saved.includes(a.id));

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8">
      <h1 className="text-3xl font-extrabold sm:text-4xl">{t("myAgents")}</h1>
      <p className="mt-1 text-muted-foreground">Everything about your agents, in one place.</p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <section className={card}>
          <h2 className="flex items-center gap-2 text-xl font-bold"><Heart className="h-5 w-5 text-pumpkin" /> Saved Agents</h2>
          {savedAgents.length === 0 ? (
            <>
              <p className="mt-2 text-muted-foreground">Tap “Save” on any agent to keep it here.</p>
              <Button asChild className="mt-4 rounded-full"><Link to="/explore">{t("explore")}</Link></Button>
            </>
          ) : (
            <ul className="mt-3 space-y-2">
              {savedAgents.map((a) => (
                <li key={a.id}>
                  <Link to="/agents/$agentId" params={{ agentId: a.id }} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-2xl bg-background p-2 hover:bg-accent">
                    <img src={a.avatar} alt="" width={320} height={320} loading="lazy" className="h-12 w-12 rounded-xl object-cover" />
                    <span className="min-w-0">
                      <span className="block truncate font-bold">{a.name}</span>
                      <span className="block truncate text-sm text-muted-foreground">{a.categoryName}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-3 text-xs text-muted-foreground">Saved on this device for now.</p>
        </section>

        <section className={card}>
          <h2 className="flex items-center gap-2 text-xl font-bold"><Zap className="h-5 w-5 text-primary" /> Active Agents</h2>
          <p className="mt-2 text-muted-foreground">No active agents yet. Once you start an agent in MyAgent, it will show up here.</p>
        </section>

        <section className={card}>
          <h2 className="flex items-center gap-2 text-xl font-bold"><ReceiptText className="h-5 w-5 text-primary" /> Renew / Billing History</h2>
          <p className="mt-2 text-muted-foreground">No payments yet. Your receipts and renewal dates will appear here.</p>
        </section>

        <section className={card}>
          <h2 className="flex items-center gap-2 text-xl font-bold"><Download className="h-5 w-5 text-pumpkin" /> Open or Download MyAgent</h2>
          <p className="mt-2 text-muted-foreground">One tap. It sets itself up.</p>
          <Button asChild className="mt-4 h-12 w-full rounded-full bg-pumpkin text-base font-bold text-ink hover:bg-pumpkin/90">
            <a href={myAgentApi.downloadUrl} target="_blank" rel="noreferrer">Open MyAgent</a>
          </Button>
        </section>

        <section className={card}>
          <h2 className="flex items-center gap-2 text-xl font-bold"><Mic className="h-5 w-5 text-primary" /> Language & Voice</h2>
          <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <span>Language</span>
            <LanguagePicker />
          </div>
          <label className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <span className="min-w-0">
              Speech-to-Speech <span className="block text-xs font-semibold text-pumpkin">Optional Voice Add-on</span>
            </span>
            <Switch checked={voiceAddon} onCheckedChange={setVoiceAddon} aria-label="Optional Voice Add-on" />
          </label>
          <p className="mt-2 text-xs text-muted-foreground">Uses your microphone only when you tap the mic in a chat.</p>
        </section>

        <section className={card}>
          <h2 className="flex items-center gap-2 text-xl font-bold"><LifeBuoy className="h-5 w-5 text-primary" /> {t("support")}</h2>
          <p className="mt-2 text-muted-foreground">Stuck? Simple answers are one tap away.</p>
          <Button asChild variant="secondary" className="mt-4 h-12 w-full rounded-full text-base font-bold">
            <Link to="/support">Get help</Link>
          </Button>
        </section>
      </div>
    </main>
  );
}
