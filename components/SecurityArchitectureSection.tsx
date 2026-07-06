"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRightIcon,
  CheckIcon,
  LayersIcon,
  LockIcon,
  ShieldCheckIcon,
} from "@/components/Icons";

const GUARANTEES = [
  {
    badge: "Web Crypto API",
    title: "Salted SHA-256 Local Hashing",
    detail:
      "Master, common, custom-site, and duress PINs are salted and hashed locally. Plaintext credentials are never written to storage.",
    Icon: LockIcon,
  },
  {
    badge: "Strict Privacy",
    title: "Zero Telemetry & Local-First Icons",
    detail:
      "Built-in brand SVGs and domain monograms work completely offline. External favicon lookups remain disabled unless you opt in.",
    Icon: ShieldCheckIcon,
  },
  {
    badge: "MV3 Cross-Browser",
    title: "Verified Multi-Browser Engine",
    detail:
      "Dedicated Manifest V3 packages built and tested for Chrome, Microsoft Edge, Opera, and Firefox with zero data collection permissions.",
    Icon: LayersIcon,
  },
] as const;

const TECHNICAL_SPECS = [
  { label: "Extension Spec", value: "Manifest V3" },
  { label: "PIN Verification", value: "Salted SHA-256 + Lockout Cooldown" },
  { label: "External Requests", value: "None by default (opt-in icons)" },
  { label: "Emergency Fail-safe", value: "Offline 16-char Recovery Key" },
  { label: "Backup Portability", value: "Local JSON Export & Import" },
] as const;

export function SecurityArchitectureSection() {
  return (
    <section
      id="security"
      className="scroll-mt-20 border-t border-border/80 bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-accent dark:border-blue-900/60 dark:bg-blue-950/40">
            Privacy Architecture
          </span>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Verifiable by Design.{" "}
            <span className="text-accent">Built for Trust.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Every rule, schedule, and credential stays inside your own browser
            profile—never synced to third-party servers.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {GUARANTEES.map(({ badge, title, detail, Icon }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="flex flex-col justify-between rounded-2xl border border-border bg-background/60 p-6 shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-accent ring-1 ring-blue-100 dark:bg-blue-950/40 dark:ring-blue-900/50">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted">
                    {badge}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted sm:text-[13px]">
                  {detail}
                </p>
              </div>
              <div className="mt-5 flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <CheckIcon className="h-3.5 w-3.5" />
                <span>Verified in MV3 runtime</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Grounded Spec Strip + Direct Links */}
        <div className="mt-8 grid gap-5 rounded-2xl border border-border bg-background/70 p-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Technical Specification
            </p>
            <dl className="mt-3 divide-y divide-border/80">
              {TECHNICAL_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-wrap items-baseline justify-between gap-2 py-2.5 text-xs"
                >
                  <dt className="text-muted">{spec.label}</dt>
                  <dd className="font-mono font-medium text-foreground">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface p-5 lg:col-span-5">
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Inspect every browser permission
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Read the full plain-language explanation for why WebVault uses
                storage, webNavigation, idle, cookies, and contextMenus—or contact
                the developer directly.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/privacy"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-accent px-4 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                <span>Privacy Policy</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/feedback"
                className="inline-flex h-9 items-center rounded-full border border-border bg-surface px-4 text-xs font-medium text-foreground transition-colors hover:bg-surface-muted"
              >
                Send Feedback
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
