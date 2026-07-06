"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckIcon, LockIcon, ShieldCheckIcon } from "@/components/Icons";

type LockStyle = "redirect" | "blur";

export function HeroBrowserDemo() {
  const [lockStyle, setLockStyle] = useState<LockStyle>("redirect");
  const [pin, setPin] = useState<string>("1234");
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleUnlock = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pin.trim().length < 4) {
      setError("Enter at least 4 characters (try 1234)");
      return;
    }
    setError(null);
    setIsUnlocked(true);
  };

  const handleRelock = () => {
    setIsUnlocked(false);
    setError(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-lg"
    >
      {/* Subtle interactive mode switcher floating cleanly above the frame */}
      <div className="mb-3 flex items-center justify-between gap-2 px-1">
        <span className="font-mono text-[11px] font-medium text-muted">
          Interactive Lock Preview
        </span>
        <div
          role="group"
          aria-label="Lock screen preview mode"
          className="inline-flex rounded-full border border-border bg-surface p-0.5 shadow-2xs"
        >
          <button
            type="button"
            onClick={() => {
              setLockStyle("redirect");
              setIsUnlocked(false);
            }}
            className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
              lockStyle === "redirect"
                ? "bg-accent text-white"
                : "text-muted hover:text-foreground"
            }`}
          >
            Lock Screen
          </button>
          <button
            type="button"
            onClick={() => {
              setLockStyle("blur");
              setIsUnlocked(false);
            }}
            className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
              lockStyle === "blur"
                ? "bg-accent text-white"
                : "text-muted hover:text-foreground"
            }`}
          >
            Privacy Blur
          </button>
        </div>
      </div>

      {/* Realistic Browser Frame */}
      <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_24px_60px_-15px_rgba(15,23,42,0.14)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)]">
        {/* Browser Chrome Toolbar */}
        <div className="flex items-center gap-3 border-b border-border bg-surface-muted/70 px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>

          <div className="flex flex-1 items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1 text-[11px] text-muted">
            <LockIcon className="h-3 w-3 shrink-0 text-accent" />
            <span className="truncate font-mono">https://www.example.com</span>
            <span
              className={`ml-auto shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                isUnlocked
                  ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  : "bg-blue-500/10 text-accent"
              }`}
            >
              {isUnlocked ? "PASS · 15m" : "LOCKED"}
            </span>
          </div>
        </div>

        {/* Viewport Stage */}
        <div className="relative min-h-[290px] overflow-hidden bg-surface p-6 sm:p-7">
          {/* Simulated Protected Webpage Content (visible when unlocked or blurred underneath) */}
          <div
            className={`space-y-4 transition-all duration-300 ${
              !isUnlocked && lockStyle === "blur"
                ? "scale-[0.99] select-none blur-md"
                : !isUnlocked
                  ? "hidden"
                  : ""
            }`}
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-foreground">
                    Temporary Pass Active
                  </p>
                  <p className="text-[11px] text-muted">
                    Auto-relocks in 15 min or on tab close
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleRelock}
                className="cursor-pointer rounded-full border border-border bg-surface-muted px-3 py-1 text-[11px] font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                Relock Now
              </button>
            </div>

            <div className="space-y-2.5 pt-1">
              <div className="h-3.5 w-2/3 rounded bg-surface-muted" />
              <div className="h-2.5 w-full rounded bg-surface-muted/80" />
              <div className="h-2.5 w-5/6 rounded bg-surface-muted/80" />
              <div className="grid grid-cols-3 gap-2.5 pt-2">
                <div className="h-14 rounded-lg border border-border bg-surface-muted/40" />
                <div className="h-14 rounded-lg border border-border bg-surface-muted/40" />
                <div className="h-14 rounded-lg border border-border bg-surface-muted/40" />
              </div>
            </div>
          </div>

          {/* Locked Overlay / Screen */}
          <AnimatePresence mode="wait">
            {!isUnlocked && (
              <motion.div
                key={lockStyle}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className={
                  lockStyle === "blur"
                    ? "absolute inset-0 flex items-center justify-center bg-slate-900/20 p-5 backdrop-blur-sm dark:bg-slate-950/45"
                    : "flex flex-col items-center justify-center text-center"
                }
              >
                <div
                  className={
                    lockStyle === "blur"
                      ? "w-full max-w-xs rounded-2xl border border-border bg-surface/95 p-5 text-center shadow-xl backdrop-blur-md"
                      : "w-full max-w-xs text-center"
                  }
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-md shadow-blue-600/25">
                    <ShieldCheckIcon className="h-6 w-6" />
                  </div>

                  <h2 className="mt-4 text-lg font-bold tracking-tight text-foreground">
                    This site is locked
                  </h2>
                  <p className="mt-1 text-xs text-muted">
                    Enter your PIN to continue
                  </p>

                  <form onSubmit={handleUnlock} className="mt-4 space-y-3">
                    <input
                      type="password"
                      value={pin}
                      onChange={(e) => {
                        setPin(e.target.value);
                        if (error) setError(null);
                      }}
                      maxLength={16}
                      aria-label="Demo PIN input"
                      placeholder="Enter PIN (e.g. 1234)"
                      className="h-10 w-full rounded-lg border border-border bg-surface-muted/50 px-3 text-center font-mono text-sm tracking-[0.28em] text-foreground outline-none transition-colors focus:border-accent focus:bg-surface"
                    />
                    {error && (
                      <p className="text-[11px] font-medium text-rose-600 dark:text-rose-400">
                        {error}
                      </p>
                    )}
                    <button
                      type="submit"
                      className="h-10 w-full cursor-pointer rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 text-xs font-semibold text-white shadow-sm transition-all hover:from-blue-700 hover:to-blue-800 active:scale-[0.98]"
                    >
                      Unlock
                    </button>
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
