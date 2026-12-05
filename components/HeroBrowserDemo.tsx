"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { DemoVaultStatus } from "@/components/HeroCanvas3D";
import { CheckIcon, LockIcon, MaskIcon } from "@/components/Icons";

type SitePresetId = "youtube" | "whatsapp" | "reddit";
type DurationOption = 15 | 30 | 60;

interface HeroBrowserDemoProps {
  status: DemoVaultStatus;
  onStatusChange: (next: DemoVaultStatus) => void;
}

const SITE_PRESETS: Record<
  SitePresetId,
  {
    id: SitePresetId;
    label: string;
    domain: string;
    url: string;
    tabTitle: string;
    tabBadge: string;
    tabColor: string;
    camouflageTitle: string;
    items: readonly { title: string; meta: string; tag: string }[];
  }
> = {
  youtube: {
    id: "youtube",
    label: "YouTube",
    domain: "youtube.com",
    url: "https://www.youtube.com/feed/subscriptions",
    tabTitle: "YouTube — Subscriptions",
    tabBadge: "▶",
    tabColor: "bg-red-600",
    camouflageTitle: "Untitled document - Google Docs",
    items: [
      {
        title: "Designing Distraction-Free Study Sessions",
        meta: "Productivity Lab",
        tag: "09:45",
      },
      {
        title: "How Browser Navigation Interceptors Work",
        meta: "Systems Engineering",
        tag: "14:20",
      },
      {
        title: "Local Web Crypto Hashing Explained",
        meta: "Security Notes",
        tag: "18:05",
      },
    ],
  },
  whatsapp: {
    id: "whatsapp",
    label: "WhatsApp",
    domain: "web.whatsapp.com",
    url: "https://web.whatsapp.com",
    tabTitle: "WhatsApp Web",
    tabBadge: "W",
    tabColor: "bg-emerald-600",
    camouflageTitle: "Q4 Financial Forecast - Google Sheets",
    items: [
      {
        title: "Product Design Sync",
        meta: "You: Uploaded the updated wireframe builds",
        tag: "11:42",
      },
      {
        title: "Aarav Verma",
        meta: "Sent you the credentials doc on Signal",
        tag: "10:15",
      },
      {
        title: "Family Group",
        meta: "Mom: Let us know when you reach home",
        tag: "09:04",
      },
    ],
  },
  reddit: {
    id: "reddit",
    label: "Reddit",
    domain: "reddit.com",
    url: "https://www.reddit.com/r/webdev",
    tabTitle: "r/webdev — Top Today",
    tabBadge: "r/",
    tabColor: "bg-orange-600",
    camouflageTitle: "Pull Request #142 · Code Review",
    items: [
      {
        title: "Showoff Saturday: Local-first Chrome extension architecture",
        meta: "1.4k upvotes · 86 comments",
        tag: "Discuss",
      },
      {
        title: "Why WebAuthn platform authenticators simplify local security",
        meta: "640 upvotes · 41 comments",
        tag: "Guide",
      },
      {
        title: "Migrating browser state cleanly without cloud sync",
        meta: "412 upvotes · 29 comments",
        tag: "Notes",
      },
    ],
  },
};

export function HeroBrowserDemo({
  status,
  onStatusChange,
}: HeroBrowserDemoProps) {
  const [siteId, setSiteId] = useState<SitePresetId>("youtube");
  const [duration, setDuration] = useState<DurationOption>(15);
  const [camouflageOn, setCamouflageOn] = useState<boolean>(false);
  const [pin, setPin] = useState<string>("1234");
  const [error, setError] = useState<string | null>(null);

  const site = SITE_PRESETS[siteId];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = pin.trim();
    if (cleaned === "0000") {
      setError(null);
      onStatusChange("duress");
      return;
    }
    if (cleaned.length < 4) {
      setError("Enter at least 4 characters to unlock.");
      return;
    }
    setError(null);
    onStatusChange("unlocked");
  };

  const handleReset = () => {
    setPin("1234");
    setError(null);
    onStatusChange("locked");
  };

  const activeTabTitle =
    status === "duress"
      ? "Software architecture - Wikipedia"
      : camouflageOn
        ? site.camouflageTitle
        : site.tabTitle;

  const activeUrl =
    status === "duress"
      ? "https://en.wikipedia.org/wiki/Software_architecture"
      : site.url;

  return (
    <div id="demo" className="scroll-mt-24">
      {/* Interactive Site Presets & Tab Camouflage Switch */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div
          role="group"
          aria-label="Choose a sample website"
          className="inline-flex rounded-lg border border-border bg-surface p-0.5 text-[11px]"
        >
          {(Object.keys(SITE_PRESETS) as SitePresetId[]).map((key) => {
            const selected = siteId === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setSiteId(key);
                  handleReset();
                }}
                className={`cursor-pointer rounded-md px-2.5 py-1 font-medium transition-colors ${
                  selected
                    ? "bg-foreground text-background"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {SITE_PRESETS[key].label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setCamouflageOn((prev) => !prev)}
          aria-pressed={camouflageOn}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            camouflageOn
              ? "border-accent bg-accent/10 text-accent"
              : "border-border bg-surface text-muted hover:text-foreground"
          }`}
        >
          <MaskIcon className="h-3.5 w-3.5" />
          <span>Tab Camouflage: {camouflageOn ? "On" : "Off"}</span>
        </button>
      </div>

      {/* Browser Frame */}
      <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-[0_20px_50px_-15px_rgba(15,23,42,0.12)] dark:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.65)]">
        {/* Realistic Browser Tab Strip */}
        <div className="flex items-end gap-1 border-b border-border bg-surface-muted/80 px-3 pt-2.5">
          <div className="mb-2 mr-2 flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-600" />
          </div>

          <div className="hidden max-w-36 items-center gap-1.5 rounded-t-md border-x border-t border-transparent px-3 py-1.5 text-[11px] text-muted sm:flex">
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500/60" />
            <span className="truncate">Notes · Workspace</span>
          </div>

          <div className="flex max-w-60 items-center gap-2 rounded-t-lg border-x border-t border-border bg-surface px-3 py-1.5 text-[11px] font-medium text-foreground">
            <span
              className={`inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-xs text-[9px] font-bold text-white ${
                status === "duress"
                  ? "bg-zinc-700"
                  : camouflageOn
                    ? "bg-blue-600"
                    : site.tabColor
              }`}
            >
              {status === "duress" ? "W" : camouflageOn ? "D" : site.tabBadge}
            </span>
            <span className="truncate">{activeTabTitle}</span>
          </div>
        </div>

        {/* Address Bar */}
        <div className="flex items-center gap-2.5 border-b border-border bg-surface px-3.5 py-2">
          <div className="flex flex-1 items-center gap-2 rounded-md border border-border bg-surface-muted/50 px-2.5 py-1 text-[11px]">
            <LockIcon
              className={`h-3 w-3 shrink-0 ${
                status === "locked"
                  ? "text-accent"
                  : status === "unlocked"
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-amber-600 dark:text-amber-400"
              }`}
            />
            <span className="truncate font-mono text-muted">{activeUrl}</span>
            <span
              className={`ml-auto shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                status === "locked"
                  ? "bg-blue-500/10 text-accent"
                  : status === "unlocked"
                    ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                    : "bg-amber-500/10 text-amber-700 dark:text-amber-400"
              }`}
            >
              {status === "locked"
                ? "LOCKED"
                : status === "unlocked"
                  ? `PASS · ${duration}m`
                  : "DECOY ACTIVE"}
            </span>
          </div>
        </div>

        {/* Viewport Content */}
        <div className="relative min-h-96 bg-surface p-5 sm:min-h-[22rem]">
          {status === "duress" ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.22 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                    Duress Mode Triggered · Decoy Redirect
                  </span>
                  <h3 className="mt-0.5 font-serif text-base font-semibold text-foreground">
                    Software architecture
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="cursor-pointer rounded-md border border-border bg-surface-muted px-2.5 py-1 text-[11px] font-medium text-foreground transition-colors hover:border-foreground"
                >
                  Back to Lock Demo
                </button>
              </div>
              <p className="text-xs leading-relaxed text-muted">
                From Wikipedia, the free encyclopedia. Software architecture is
                the set of structures needed to reason about a software system,
                comprising software elements, relations among them, and
                properties of both.
              </p>
              <div className="rounded-lg border border-amber-500/25 bg-amber-500/5 p-3 text-[11px] text-muted">
                <strong className="text-foreground">Coercion defense:</strong>{" "}
                Entering your secondary emergency PIN smoothly switches the tab
                to a safe decoy page while keeping blocked domains concealed.
              </div>
            </motion.div>
          ) : (
            <>
              {/* Underlying Page Content (blurred behind frosted overlay when locked) */}
              <div
                className={`space-y-3 transition-all duration-300 ${
                  status === "locked"
                    ? "pointer-events-none select-none blur-md"
                    : ""
                }`}
              >
                <div className="flex items-center justify-between border-b border-border pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-xs font-semibold text-foreground">
                      Unlocked for {duration} minutes
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="cursor-pointer rounded-md border border-border bg-surface-muted px-2.5 py-1 text-[11px] font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    Relock (Alt+Shift+L)
                  </button>
                </div>

                <div className="space-y-2.5">
                  {site.items.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-center justify-between gap-3 rounded-lg border border-border bg-background/60 p-2.5"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-16 shrink-0 items-center justify-center rounded bg-zinc-200 font-mono text-[10px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                          {item.tag}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-foreground">
                            {item.title}
                          </p>
                          <p className="truncate text-[11px] text-muted">
                            {item.meta}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Frosted Privacy Blur Lock Card */}
              <AnimatePresence mode="wait">
                {status === "locked" && (
                  <motion.div
                    key="blur-lock"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                    className="absolute inset-0 flex items-center justify-center bg-slate-900/20 p-4 backdrop-blur-xs dark:bg-slate-950/50"
                  >
                    <div className="w-full max-w-xs rounded-xl border border-border bg-surface/95 p-5 text-center shadow-xl backdrop-blur-md">
                      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-white">
                        <LockIcon className="h-5 w-5" />
                      </div>

                      <h2 className="mt-3 text-base font-bold tracking-tight text-foreground">
                        {site.domain} is locked
                      </h2>
                      <p className="mt-1 text-xs text-muted">
                        Choose pass duration and unlock
                      </p>

                      {/* Duration Selector matching Extension Lock UI */}
                      <div className="mt-3 grid grid-cols-3 gap-1.5">
                        {([15, 30, 60] as DurationOption[]).map((mins) => (
                          <button
                            key={mins}
                            type="button"
                            onClick={() => setDuration(mins)}
                            className={`cursor-pointer rounded-md border py-1 font-mono text-[11px] font-medium transition-colors ${
                              duration === mins
                                ? "border-accent bg-accent/10 text-accent"
                                : "border-border bg-surface-muted/40 text-muted hover:text-foreground"
                            }`}
                          >
                            {mins === 60 ? "1h" : `${mins}m`}
                          </button>
                        ))}
                      </div>

                      <form onSubmit={handleSubmit} className="mt-3 space-y-2.5">
                        <input
                          type="password"
                          value={pin}
                          onChange={(e) => {
                            setPin(e.target.value);
                            if (error) setError(null);
                          }}
                          maxLength={16}
                          aria-label="Sample PIN input"
                          className="h-9 w-full rounded-lg border border-border bg-surface-muted/50 px-3 text-center font-mono text-sm tracking-[0.28em] text-foreground outline-none transition-colors focus:border-accent focus:bg-surface"
                        />
                        {error && (
                          <p className="text-[11px] font-medium text-rose-600 dark:text-rose-400">
                            {error}
                          </p>
                        )}
                        <button
                          type="submit"
                          className="h-9 w-full cursor-pointer rounded-lg bg-accent text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
                        >
                          Unlock ({duration === 60 ? "1 hr" : `${duration}m`})
                        </button>
                      </form>

                      <p className="mt-2.5 font-mono text-[10px] text-muted">
                        Demo: any 4+ chars · try{" "}
                        <button
                          type="button"
                          onClick={() => {
                            setPin("0000");
                            setError(null);
                            onStatusChange("duress");
                          }}
                          className="cursor-pointer font-semibold text-foreground underline decoration-border underline-offset-2 transition-colors hover:text-accent"
                        >
                          0000 for Duress
                        </button>
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
