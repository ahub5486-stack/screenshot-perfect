import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Mic, MicOff, Pause, Play, RotateCcw, Send, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import { ErrorCard, MissingCard } from "@/components/site/RouteStates";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { getAgent, getCategory } from "@/data/catalog";
import { SPEECH_LOCALE } from "@/lib/i18n";
import { usePrefs } from "@/lib/prefs";

export const Route = createFileRoute("/agents/$agentId/talk")({
  validateSearch: (s: Record<string, unknown>): { demo?: boolean } =>
    s["demo"] === true || s["demo"] === "true" ? { demo: true } : {},
  loader: ({ params }) => {
    const agent = getAgent(params.agentId);
    if (!agent) throw notFound();
    return { agent };
  },
  head: ({ loaderData }) => {
    const a = loaderData?.agent;
    if (!a) return { meta: [{ title: "Talk to Agent — Software Vala™" }, { name: "robots", content: "noindex" }] };
    const title = `Talk to ${a.name} — Software Vala™`;
    const description = `Chat with ${a.name} in preview mode and see how it would help your ${a.categoryName.toLowerCase()} business.`;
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
  component: TalkPage,
  notFoundComponent: () => <MissingCard what="agent" />,
  errorComponent: ErrorCard,
});

type Msg = { id: number; from: "user" | "agent"; text: string };

type Recognition = {
  lang: string;
  interimResults: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
};

const WHAT_CAN_YOU_DO = "What can you do?";

function TalkPage() {
  const { agent } = Route.useLoaderData();
  const { demo } = Route.useSearch();
  const { lang, voiceAddon, setVoiceAddon } = usePrefs();
  const category = getCategory(agent.categorySlug);
  const starters = [...(category?.starters.map((s) => s.question) ?? []), WHAT_CAN_YOU_DO];

  const [messages, setMessages] = useState<Msg[]>([
    { id: 0, from: "agent", text: `Hi! I'm ${agent.name}. ${agent.intro} Tap a question below or type your own.` },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [speakingId, setSpeakingId] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [listening, setListening] = useState(false);
  const nextId = useRef(1);
  const timers = useRef<number[]>([]);
  const recRef = useRef<Recognition | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const voiceRef = useRef(voiceAddon);
  voiceRef.current = voiceAddon;

  const replyFor = useCallback(
    (text: string): string => {
      const clean = text.trim().toLowerCase();
      const hit = category?.starters.find((s) => s.question.toLowerCase() === clean);
      if (hit) return hit.answer;
      if (clean === WHAT_CAN_YOU_DO.toLowerCase()) {
        return `Here is what I do: ${category?.capabilities.join("; ") ?? agent.intro}.`;
      }
      return "This is a preview, so I can only answer the sample questions below. Connect MyAgent and I'll answer anything about your business, live.";
    },
    [agent.intro, category],
  );

  const speak = useCallback(
    (m: Msg) => {
      if (!("speechSynthesis" in window)) {
        toast("Your browser can't read aloud.");
        return;
      }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(m.text);
      u.lang = SPEECH_LOCALE[lang] ?? "en-IN";
      u.onend = () => setSpeakingId((id) => (id === m.id ? null : id));
      u.onerror = () => setSpeakingId((id) => (id === m.id ? null : id));
      setPaused(false);
      setSpeakingId(m.id);
      window.speechSynthesis.speak(u);
    },
    [lang],
  );

  const ask = useCallback(
    (text: string, delay = 700) => {
      const clean = text.trim();
      if (!clean) return;
      setMessages((m) => [...m, { id: nextId.current++, from: "user", text: clean }]);
      setTyping(true);
      const timer = window.setTimeout(() => {
        const reply: Msg = { id: nextId.current++, from: "agent", text: replyFor(clean) };
        setMessages((m) => [...m, reply]);
        setTyping(false);
        if (voiceRef.current) speak(reply);
      }, delay);
      timers.current.push(timer);
    },
    [replyFor, speak],
  );

  useEffect(() => {
    if (!demo) return;
    const qs = category?.starters.map((s) => s.question) ?? [];
    qs.forEach((q, i) => {
      timers.current.push(window.setTimeout(() => ask(q, 900), 800 + i * 2600));
    });
    // demo plays once per visit
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [demo]);

  useEffect(() => {
    const list = timers.current;
    return () => {
      list.forEach((t) => window.clearTimeout(t));
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      recRef.current?.stop();
    };
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [messages, typing]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
    setInput("");
  };

  const toggleMic = () => {
    if (listening) {
      recRef.current?.stop();
      return;
    }
    const w = window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
    const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Ctor) {
      toast("Your browser can't listen yet. Please type instead.");
      return;
    }
    const rec = new Ctor();
    rec.lang = SPEECH_LOCALE[lang] ?? "en-IN";
    rec.interimResults = false;
    rec.onresult = (e) => {
      const said = e.results[0]?.[0]?.transcript ?? "";
      if (voiceRef.current) ask(said);
      else setInput(said);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => {
      setListening(false);
      toast("I couldn't hear that. Please allow the microphone and try again.");
    };
    recRef.current = rec;
    setListening(true);
    rec.start();
  };

  const togglePause = () => {
    if (paused) window.speechSynthesis.resume();
    else window.speechSynthesis.pause();
    setPaused(!paused);
  };

  const lively = typing || (speakingId !== null && !paused);

  return (
    <main className="mx-auto grid w-full max-w-5xl gap-5 px-4 py-6 md:grid-cols-[18rem_minmax(0,1fr)]">
      <aside className="md:sticky md:top-20 md:self-start">
        <Link to="/agents/$agentId" params={{ agentId: agent.id }} className="text-sm font-semibold text-primary hover:underline">
          ← Back to {agent.name}
        </Link>
        <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-3xl border border-border bg-card p-4 md:grid-cols-1 md:text-center">
          <div className="relative mx-auto h-24 w-24 md:h-48 md:w-48">
            <img
              src={agent.avatar}
              alt={`${agent.name} avatar`}
              width={320}
              height={320}
              data-testid="talk-avatar"
              className={`h-full w-full rounded-3xl object-cover ${lively ? "animate-talk" : "animate-breathe"}`}
            />
            {lively ? (
              <span aria-hidden="true" className="absolute -bottom-2 left-1/2 flex h-5 -translate-x-1/2 items-end gap-0.5 rounded-full bg-background px-2 py-1">
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className="animate-bar h-3 w-1 rounded-full bg-pumpkin" style={{ animationDelay: `${i * 120}ms` }} />
                ))}
              </span>
            ) : null}
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-2xl font-extrabold">Talk to {agent.name}</h1>
            <p className="text-sm text-muted-foreground">{agent.categoryName} · {agent.languages.join(" • ")}</p>
            <p className="mt-2 inline-block rounded-full border border-border px-3 py-1 text-xs font-semibold text-muted-foreground">
              Preview mode • Connect MyAgent for live AI
            </p>
          </div>
        </div>

        <div className="mt-3 rounded-2xl border border-border bg-card p-4">
          <label className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <span className="min-w-0">
              <span className="block text-sm font-bold">Speech-to-Speech</span>
              <span className="block text-xs font-semibold text-pumpkin">Optional Voice Add-on</span>
            </span>
            <Switch checked={voiceAddon} onCheckedChange={setVoiceAddon} aria-label="Optional Voice Add-on: Speech-to-Speech" />
          </label>
          <p className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-2 text-xs leading-4 text-muted-foreground">
            <ShieldCheck className="h-4 w-4 shrink-0 text-primary" />
            <span>
              Speak and hear replies aloud. Your browser will ask to use the microphone. In this preview your voice stays
              with your browser's own speech feature and is not saved by Software Vala.
            </span>
          </p>
        </div>
      </aside>

      <section aria-label={`Chat with ${agent.name}`} className="flex min-h-[28rem] min-w-0 flex-col rounded-3xl border border-border bg-card">
        <div role="log" aria-live="polite" className="flex-1 space-y-3 overflow-y-auto p-4 sm:p-5 md:max-h-[60vh]">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-base ${m.from === "user" ? "rounded-br-sm bg-primary text-primary-foreground" : "rounded-bl-sm bg-secondary text-foreground"}`}>
                <p>{m.text}</p>
                {m.from === "agent" ? (
                  <div className="mt-2 flex items-center gap-1">
                    {speakingId === m.id ? (
                      <button type="button" onClick={togglePause} aria-label={paused ? "Resume reading" : "Pause reading"} className="flex h-8 w-8 items-center justify-center rounded-full bg-background/60 hover:bg-background">
                        {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                      </button>
                    ) : (
                      <button type="button" onClick={() => speak(m)} aria-label="Read aloud" className="flex h-8 w-8 items-center justify-center rounded-full bg-background/60 hover:bg-background">
                        <Play className="h-4 w-4" />
                      </button>
                    )}
                    <button type="button" onClick={() => speak(m)} aria-label="Replay" className="flex h-8 w-8 items-center justify-center rounded-full bg-background/60 hover:bg-background">
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          ))}
          {typing ? <p className="text-sm text-muted-foreground">{agent.name} is typing…</p> : null}
          <div ref={endRef} />
        </div>

        <div className="border-t border-border p-3 sm:p-4">
          <div className="no-scrollbar mb-3 flex gap-2 overflow-x-auto">
            {starters.map((s) => (
              <button key={s} type="button" onClick={() => ask(s)} className="shrink-0 rounded-full border border-primary px-3 py-1.5 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground">
                {s}
              </button>
            ))}
          </div>
          <form onSubmit={onSubmit} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2">
            <Button
              type="button"
              size="icon-lg"
              variant={listening ? "default" : "secondary"}
              onClick={toggleMic}
              aria-pressed={listening}
              aria-label={listening ? "Stop listening" : "Speak your message"}
              className="h-12 w-12 rounded-full [&_svg]:size-5"
            >
              {listening ? <MicOff /> : <Mic />}
            </Button>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Your message"
              placeholder={listening ? "Listening…" : "Type a message"}
              className="h-12 w-full rounded-full border border-input bg-background px-4 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            />
            <Button type="submit" size="icon-lg" aria-label="Send" disabled={!input.trim()} className="h-12 w-12 rounded-full bg-pumpkin text-ink hover:bg-pumpkin/90 [&_svg]:size-5">
              <Send />
            </Button>
          </form>
          <p className="mt-2 text-xs text-muted-foreground">Tip: tap the mic, then check and fix the words before you send.</p>
          <Button asChild className="mt-3 h-12 w-full rounded-full text-base font-bold">
            <Link to="/agents/$agentId/get" params={{ agentId: agent.id }}>
              I like {agent.name} — Choose Plan
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
