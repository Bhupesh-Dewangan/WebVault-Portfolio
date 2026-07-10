"use client";

import { useState, type ComponentType, type SVGProps } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  FingerprintIcon,
  LockIcon,
  MaskIcon,
  ShieldCheckIcon,
} from "@/components/Icons";

interface ScenarioItem {
  id: string;
  label: string;
  headline: string;
  summary: string;
  controls: readonly string[];
}

const SCENARIOS: readonly ScenarioItem[] = [
  {
    id: "shared",
    label: "Shared Laptop",
    headline: "Hand over your laptop without signing out of private tabs.",
    summary:
      "Lock WhatsApp Web, email, or financial dashboards separately from your system PIN. Even if someone knows your Windows PIN, your Common Website PIN keeps personal tabs locked—while your Master PIN stays reserved for security rules.",
    controls: [
      "Separate daily Website PIN vs admin Master PIN",
      "Auto-lock on tab close or 5–30 min inactivity",
      "Windows Hello / Touch ID verification option",
    ],
  },
  {
    id: "focus",
    label: "Deep Work & Study",
    headline: "Cap distracting sites without deleting your accounts.",
    summary:
      "Set weekday or overnight focus schedules and allocate strict daily browsing budgets (for example, 15 minutes of YouTube per day). When time expires, WebVault gives an optional 2-minute warning before locking automatically.",
    controls: [
      "Day-of-week & overnight schedules (22:00–06:00)",
      "Per-domain daily minute quotas + 1-time grace pass",
      "Automatic blocking across all subdomains",
    ],
  },
  {
    id: "stealth",
    label: "Public & Office Privacy",
    headline: "Hide sensitive screens and open tab titles in one keystroke.",
    summary:
      "Press Alt+Shift+L anywhere to immediately revoke passes and blur the screen or jump to a clean destination. Enable Tab Camouflage to disguise locked tab titles and favicons as workplace docs.",
    controls: [
      "Global Alt+Shift+L Panic Lock shortcut",
      "Per-site Tab Camouflage & custom icons",
      "Emergency Duress PIN for decoy redirection",
    ],
  },
];

interface CapabilityItem {
  index: string;
  title: string;
  description: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}

const CAPABILITIES: readonly CapabilityItem[] = [
  {
    index: "01",
    title: "Daily PIN vs Master PIN Isolation",
    description:
      "Use a quick daily PIN for unlocking tabs in public while keeping your Master PIN exclusively for dashboard rules and security changes.",
    Icon: LockIcon,
  },
  {
    index: "02",
    title: "In-Page Blur or Full Redirection",
    description:
      "Freeze protected tabs under a frosted glass overlay preserving scroll position, or block pages before they render.",
    Icon: ShieldCheckIcon,
  },
  {
    index: "03",
    title: "Timed Access Passes",
    description:
      "Unlock a domain for 15 minutes, 30 minutes, 1 hour, or the active session—then relock automatically on tab close or idle.",
    Icon: ClockIcon,
  },
  {
    index: "04",
    title: "Hardware Biometrics",
    description:
      "Pair Windows Hello or Apple Touch ID locally via WebAuthn to unlock protected tabs and settings without typing.",
    Icon: FingerprintIcon,
  },
  {
    index: "05",
    title: "Schedules & Screen-Time Caps",
    description:
      "Lock selected categories automatically during work hours or enforce per-site daily minute allowances.",
    Icon: CalendarIcon,
  },
  {
    index: "06",
    title: "Tab Camouflage & Tamper Shield",
    description:
      "Mask open locked tabs with realistic document titles and require your Master PIN before opening extension removal settings.",
    Icon: MaskIcon,
  },
];

export function FeaturesSection() {
  const [activeScenarioId, setActiveScenarioId] = useState<string>("shared");
  const activeScenario =
    SCENARIOS.find((s) => s.id === activeScenarioId) ?? SCENARIOS[0];

  return (
    <section
      id="capabilities"
      className="scroll-mt-20 border-b border-border bg-background py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Interactive Scenario Switcher (Abstracting Features into Real Human Situations) */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Designed for everyday privacy situations.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Pick a common situation to see which controls work together under
              the hood.
            </p>

            <div
              role="tablist"
              aria-label="Common WebVault scenarios"
              className="mt-6 flex flex-col gap-2"
            >
              {SCENARIOS.map((scenario) => {
                const selected = scenario.id === activeScenario.id;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveScenarioId(scenario.id)}
                    className={`cursor-pointer rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors ${
                      selected
                        ? "border-foreground bg-surface text-foreground shadow-2xs"
                        : "border-border bg-transparent text-muted hover:bg-surface/60 hover:text-foreground"
                    }`}
                  >
                    {scenario.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScenario.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="rounded-xl border border-border bg-surface p-6 sm:p-8"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-accent">
                  {activeScenario.label}
                </p>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-foreground">
                  {activeScenario.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {activeScenario.summary}
                </p>

                <ul className="mt-6 divide-y divide-border border-t border-border">
                  {activeScenario.controls.map((control) => (
                    <li
                      key={control}
                      className="flex items-center gap-3 py-3 text-xs font-medium text-foreground sm:text-[13px]"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{control}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Hairline Numbered Capability Matrix */}
        <div className="mt-16 border-t border-border pt-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-lg font-bold tracking-tight text-foreground">
                Core capabilities
              </h3>
              <p className="mt-1 text-xs text-muted">
                Every rule is stored and evaluated strictly inside your browser.
              </p>
            </div>
            <Link
              href="/features"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-border bg-surface px-4 text-xs font-semibold text-foreground transition-colors hover:border-foreground hover:bg-surface-muted"
            >
              <span>View all</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map(({ index, title, description, Icon }) => (
              <div
                key={index}
                className="flex flex-col justify-between border-b border-r border-border bg-surface p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted">
                      {index}
                    </span>
                    <Icon className="h-4 w-4 text-accent" />
                  </div>
                  <h4 className="mt-4 text-sm font-semibold text-foreground">
                    {title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
