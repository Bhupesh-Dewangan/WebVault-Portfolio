"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { DemoVaultStatus } from "@/components/HeroCanvas3D";
import { CheckIcon, LockIcon, MaskIcon } from "@/components/Icons";

type LockStyle = "blur" | "redirect";

interface HeroBrowserDemoProps {
  status: DemoVaultStatus;
  onStatusChange: (next: DemoVaultStatus) => void;
}

const SAMPLE_FEED = [
  {
    channel: "Systems Engineering",
    title: "How Browser Navigation Interceptors Prevent Page Flash",
    duration: "14:20",
  },
  {
    channel: "Productivity Lab",
    title: "Designing Distraction-Free Study Sessions With Timed Passes",
    duration: "09:45",
  },
  {
    channel: "Web Security Notes",
    title: "Local Web Crypto Hashing vs Cloud Auth Extensions",
    duration: "18:05",
  },
] as const;

export function HeroBrowserDemo({
  status,
  onStatusChange,
}: HeroBrowserDemoProps) {
  const [lockStyle, setLockStyle] = useState<LockStyle>("blur");
  const [camouflageOn, setCamouflageOn] = useState<boolean>(false);
  const [pin, setPin] = useState<string>("1234");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = pin.trim();
    if (cleaned === "0000") {
      setError(null);
      onStatusChange("duress");
      return;
    }
    if (cleaned.length < 4) {
      setError("Enter 1234 to unlock, or 0000 for Duress decoy.");
      return;
    }
    setError(null);
    onStatusChange("unlocked");
  };

  const handleTriggerDuress = () => {
    setPin("0000");
    setError(null);
    onStatusChange("duress");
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
        ? "Untitled document - Google Docs"
        : "YouTube — Watch Later";

  const activeUrl =
    status === "duress"
      ? "https://en.wikipedia.org/wiki/Software_architecture"
      : "https://www.youtube.com/feed/subscriptions";

  return (
    <div id="demo" className="scroll-mt-24">
      {/* Interactive Feature Controls Bar */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div
          role="group"
          aria-label="Lock screen behavior"
          className="inline-flex rounded-lg border border-border bg-surface p-0.5 text-[11px]"
        >
          <button
            type="button"
            onClick={() => {
              setLockStyle("blur");
              handleReset();
            }}
            className={`cursor-pointer rounded-md px-2.5 py-1 font-medium transition-colors ${
              lockStyle === "blur"
                ? "bg-foreground text-background"
                : "text-muted hover:text-foreground"
            }`}
          >
            Privacy Blur
          </button>
          <button
            type="button"
            onClick={() => {
              setLockStyle("redirect");
              handleReset();
            }}
            className={`cursor-pointer rounded-md px-2.5 py-1 font-medium transition-colors ${
              lockStyle === "redirect"
                ? "bg-foreground text-background"
                : "text-muted hover:text-foreground"
            }`}
          >
            Hard Redirect
          </button>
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

          {/* Neighbor Tab */}
          <div className="hidden max-w-[140px] items-center gap-1.5 rounded-t-md border-x border-t border-transparent px-3 py-1.5 text-[11px] text-muted sm:flex">
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500/60" />
            <span className="truncate">Inbox (4) · Mail</span>
          </div>

          {/* Active Protected Tab (morphs live on Tab Camouflage toggle!) */}
          <div className="flex max-w-[240px] items-center gap-2 rounded-t-lg border-x border-t border-border bg-surface px-3 py-1.5 text-[11px] font-medium text-foreground">
            <span
              className={`inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-xs text-[9px] font-bold text-white ${
                status === "duress"
                  ? "bg-zinc-700"
                  : camouflageOn
                    ? "bg-blue-600"
                    : "bg-red-600"
              }`}
            >
              {status === "duress" ? "W" : camouflageOn ? "D" : "▶"}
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
                  ? "PASS · 15m"
                  : "DECOY ACTIVE"}
            </span>
          </div>
        </div>

        {/* Viewport Content */}
        <div className="relative min-h-[305px] bg-surface p-5">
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
                    Duress PIN Entered (0000) · Decoy Redirect
                  </span>
                  <h3 className="mt-0.5 text-base font-serif font-semibold text-foreground">
                    Software architecture
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="cursor-pointer rounded-md border border-border bg-surface-muted px-2.5 py-1 text-[11px] font-medium text-foreground transition-colors hover:border-foreground"
                >
                  Reset Demo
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
                WebVault smoothly navigated away to a neutral site while keeping
                your blocked domains completely hidden.
              </div>
            </motion.div>
          ) : (
            <>
              {/* Underlying Realistic Feed (blurred when locked in Blur mode) */}
              <div
                className={`space-y-3 transition-all duration-300 ${
                  status === "locked" && lockStyle === "blur"
                    ? "pointer-events-none select-none blur-md"
                    : status === "locked"
                      ? "hidden"
                      : ""
                }`}
              >
                <div className="flex items-center justify-between border-b border-border pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-xs font-semibold text-foreground">
                      Unlocked for 15 minutes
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
                  {SAMPLE_FEED.map((video) => (
                    <div
                      key={video.title}
                      className="flex items-center justify-between gap-3 rounded-lg border border-border bg-background/60 p-2.5"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-10 w-16 shrink-0 items-center justify-center rounded bg-zinc-200 font-mono text-[10px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                          {video.duration}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-foreground">
                            {video.title}
                          </p>
                          <p className="text-[11px] text-muted">
                            {video.channel}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lock Overlay / Redirect Screen */}
              <AnimatePresence mode="wait">
                {status === "locked" && (
                  <motion.div
                    key={lockStyle}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                    className={
                      lockStyle === "blur"
                        ? "absolute inset-0 flex items-center justify-center bg-slate-900/20 p-4 backdrop-blur-xs dark:bg-slate-950/50"
                        : "flex flex-col items-center justify-center py-2 text-center"
                    }
                  >
                    <div
                      className={
                        lockStyle === "blur"
                          ? "w-full max-w-xs rounded-xl border border-border bg-surface/95 p-5 text-center shadow-xl backdrop-blur-md"
                          : "w-full max-w-xs text-center"
                      }
                    >
                      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-white">
                        <LockIcon className="h-5 w-5" />
                      </div>

                      <h2 className="mt-3 text-base font-bold tracking-tight text-foreground">
                        youtube.com is locked
                      </h2>
                      <p className="mt-1 text-xs text-muted">
                        Enter Daily Website PIN (try{" "}
                        <code className="font-mono text-foreground">1234</code>)
                      </p>

                      <form onSubmit={handleSubmit} className="mt-3.5 space-y-2.5">
                        <input
                          type="password"
                          value={pin}
                          onChange={(e) => {
                            setPin(e.target.value);
                            if (error) setError(null);
                          }}
                          maxLength={16}
                          aria-label="Demo PIN input"
                          className="h-9 w-full rounded-lg border border-border bg-surface-muted/50 px-3 text-center font-mono text-sm tracking-[0.28em] text-foreground outline-none transition-colors focus:border-accent focus:bg-surface"
                        />
                        {error && (
                          <p className="text-[11px] font-medium text-rose-600 dark:text-rose-400">
                            {error}
                          </p>
                        )}
                        <div className="flex gap-2">
                          <button
                            type="submit"
                            className="h-9 flex-1 cursor-pointer rounded-lg bg-accent text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
                          >
                            Unlock 15m
                          </button>
                          <button
                            type="button"
                            onClick={handleTriggerDuress}
                            className="h-9 cursor-pointer rounded-lg border border-border bg-surface px-2.5 text-[11px] font-medium text-muted transition-colors hover:border-amber-500/50 hover:text-amber-700 dark:hover:text-amber-400"
                            title="Test Coercion Decoy Redirect"
                          >
                            Duress (0000)
                          </button>
                        </div>
                      </form>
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
