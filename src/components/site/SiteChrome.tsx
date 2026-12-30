import { useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Compass, Home, LayoutGrid, Search, Sparkles, User } from "lucide-react";

import { LanguagePicker } from "@/components/site/LanguagePicker";
import { usePrefs } from "@/lib/prefs";

const navLink =
  "rounded-full px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-accent data-[status=active]:text-foreground";

export function SiteHeader() {
  const { t, role, currency, setCurrency } = usePrefs();
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    const text = q.trim();
    void navigate({ to: "/explore", search: text ? { q: text } : {} });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 shadow-header backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 sm:gap-3">
        <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="Software Vala home">
          <img src="/favicon.png" alt="" width={40} height={40} className="h-10 w-10 rounded-full" />
          <span className="hidden font-display text-lg font-bold tracking-tight text-foreground sm:inline">
            Software Vala<span className="align-super text-[10px]">™</span>
          </span>
        </Link>

        <nav aria-label="Main" className="ml-2 hidden items-center lg:flex">
          <Link to="/" className={navLink} activeOptions={{ exact: true }}>
            {t("home")}
          </Link>
          <Link to="/explore" className={navLink}>
            {t("explore")}
          </Link>
          <Link to="/categories" className={navLink}>
            {t("categories")}
          </Link>
          <Link to="/my-agents" className={navLink}>
            {t("myAgents")}
          </Link>
          {role !== "customer" ? (
            <Link to="/creator" className={navLink}>
              Creator Studio
            </Link>
          ) : null}
          {role === "admin" ? (
            <Link to="/admin" className={navLink}>
              Admin
            </Link>
          ) : null}
        </nav>

        <form onSubmit={onSearch} role="search" className="ml-auto flex min-w-0 flex-1 justify-end">
          <label className="relative block w-full max-w-64">
            <span className="sr-only">{t("search")}</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              type="search"
              placeholder={t("search")}
              className="h-9 w-full rounded-full border border-input bg-card pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>
        </form>

        <button
          type="button"
          onClick={() => setCurrency(currency === "INR" ? "USD" : "INR")}
          aria-label={`Prices shown in ${currency === "INR" ? "rupees" : "dollars"}. Tap to switch.`}
          className="hidden h-9 shrink-0 items-center rounded-full border border-input px-3 text-sm font-semibold text-foreground hover:bg-accent sm:inline-flex"
        >
          {currency === "INR" ? "₹ INR" : "$ USD"}
        </button>
        <LanguagePicker />
        <Link
          to="/profile"
          aria-label={t("profile")}
          className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground hover:bg-accent lg:flex"
        >
          <User className="h-4 w-4" />
        </Link>
      </div>
    </header>
  );
}

const tab =
  "flex min-w-0 flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-semibold text-muted-foreground data-[status=active]:text-primary";

export function MobileTabs() {
  const { t } = usePrefs();
  return (
    <nav aria-label="Main mobile" className="fixed inset-x-0 bottom-0 z-40 flex border-t border-border bg-background/95 backdrop-blur-md lg:hidden">
      <Link to="/" className={tab} activeOptions={{ exact: true }}>
        <Home className="h-5 w-5" />
        <span className="max-w-full truncate px-1">{t("home")}</span>
      </Link>
      <Link to="/explore" className={tab}>
        <Compass className="h-5 w-5" />
        <span className="max-w-full truncate px-1">{t("explore")}</span>
      </Link>
      <Link to="/categories" className={tab}>
        <LayoutGrid className="h-5 w-5" />
        <span className="max-w-full truncate px-1">{t("categories")}</span>
      </Link>
      <Link to="/my-agents" className={tab}>
        <Sparkles className="h-5 w-5" />
        <span className="max-w-full truncate px-1">{t("myAgents")}</span>
      </Link>
      <Link to="/profile" className={tab}>
        <User className="h-5 w-5" />
        <span className="max-w-full truncate px-1">{t("profile")}</span>
      </Link>
    </nav>
  );
}

export function SiteFooter() {
  const { t } = usePrefs();
  return (
    <footer className="mt-16 border-t border-border pb-24 pt-8 lg:pb-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="font-semibold text-foreground">Software Vala™</span> — The Name of Trust. Agents shown are
          samples until the live marketplace is connected.
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <Link to="/support" className="hover:text-foreground">
            {t("support")}
          </Link>
          <Link to="/categories" className="hover:text-foreground">
            {t("categories")}
          </Link>
          <Link to="/profile" className="hover:text-foreground">
            {t("profile")}
          </Link>
        </div>
      </div>
    </footer>
  );
}

export function Page({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <main className={`mx-auto w-full max-w-7xl px-4 py-8 ${className}`}>{children}</main>;
}
