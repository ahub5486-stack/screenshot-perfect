import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { translate, type TKey } from "@/lib/i18n";
import { currencyForVisitor, type Currency } from "@/lib/pricing";

export type Role = "customer" | "creator" | "admin";

export type AgentDraft = {
  id: string;
  name: string;
  category: string;
  avatarRole: string;
  intro: string;
  capabilities: string[];
  monthly: string;
  yearly: string;
  website: string;
  social: string;
  status: "Draft" | "Sent for review" | "Approved" | "Needs changes";
};

type Stored = {
  lang: string;
  currency: Currency | null;
  role: Role;
  saved: string[];
  voiceAddon: boolean;
  drafts: AgentDraft[];
};

const KEY = "softwarevala.prefs.v1";
const DEFAULTS: Stored = { lang: "EN", currency: null, role: "customer", saved: [], voiceAddon: false, drafts: [] };

type Prefs = {
  ready: boolean;
  lang: string;
  currency: Currency;
  role: Role;
  saved: string[];
  voiceAddon: boolean;
  drafts: AgentDraft[];
  t: (key: TKey) => string;
  setLang: (code: string) => void;
  setCurrency: (c: Currency) => void;
  setRole: (r: Role) => void;
  toggleSaved: (id: string) => void;
  setVoiceAddon: (on: boolean) => void;
  saveDraft: (d: AgentDraft) => void;
  removeDraft: (id: string) => void;
};

const Ctx = createContext<Prefs | null>(null);

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Stored>(DEFAULTS);
  const [detected, setDetected] = useState<Currency>("INR");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) setState({ ...DEFAULTS, ...(JSON.parse(raw) as Partial<Stored>) });
    } catch {
      // ignore unreadable storage
    }
    setDetected(
      currencyForVisitor(Intl.DateTimeFormat().resolvedOptions().timeZone, window.navigator.language),
    );
    setReady(true);
  }, []);

  const update = useCallback((patch: Partial<Stored> | ((s: Stored) => Partial<Stored>)) => {
    setState((prev) => {
      const next = { ...prev, ...(typeof patch === "function" ? patch(prev) : patch) };
      try {
        window.localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        // ignore full or blocked storage
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (ready) document.documentElement.lang = state.lang.toLowerCase();
  }, [ready, state.lang]);

  const value = useMemo<Prefs>(
    () => ({
      ready,
      lang: state.lang,
      currency: state.currency ?? detected,
      role: state.role,
      saved: state.saved,
      voiceAddon: state.voiceAddon,
      drafts: state.drafts,
      t: (key) => translate(state.lang, key),
      setLang: (lang) => update({ lang }),
      setCurrency: (currency) => update({ currency }),
      setRole: (role) => update({ role }),
      toggleSaved: (id) =>
        update((s) => ({ saved: s.saved.includes(id) ? s.saved.filter((x) => x !== id) : [...s.saved, id] })),
      setVoiceAddon: (voiceAddon) => update({ voiceAddon }),
      saveDraft: (d) => update((s) => ({ drafts: [d, ...s.drafts.filter((x) => x.id !== d.id)] })),
      removeDraft: (id) => update((s) => ({ drafts: s.drafts.filter((x) => x.id !== id) })),
    }),
    [ready, state, detected, update],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function usePrefs(): Prefs {
  const v = useContext(Ctx);
  if (!v) throw new Error("usePrefs must be used inside PrefsProvider");
  return v;
}
