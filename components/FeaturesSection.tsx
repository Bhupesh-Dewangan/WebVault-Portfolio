"use client";

import type { ComponentType, SVGProps } from "react";
import { motion } from "motion/react";
import {
  CalendarIcon,
  ClockIcon,
  FingerprintIcon,
  LockIcon,
  MaskIcon,
  ShieldCheckIcon,
} from "@/components/Icons";

interface FeatureItem {
  title: string;
  description: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}

const FEATURES: readonly FeatureItem[] = [
  {
    title: "3-Tier PIN Security",
    description:
      "Separate Master, Common Website, and per-site Custom PINs with strict dashboard isolation.",
    Icon: LockIcon,
  },
  {
    title: "Dual Lock Modes",
    description:
      "Block tabs cleanly before loading or cover open pages behind an instant frosted privacy blur.",
    Icon: ShieldCheckIcon,
  },
  {
    title: "Temporary Access",
    description:
      "Unlock sites for 15m, 30m, 1h, or active sessions with automatic relock on close or idle.",
    Icon: ClockIcon,
  },
  {
    title: "Biometric Unlock",
    description:
      "Verify with Windows Hello or Apple Touch ID locally via WebAuthn hardware credentials.",
    Icon: FingerprintIcon,
  },
  {
    title: "Scheduled Focus",
    description:
      "Enforce work-hour or overnight focus windows alongside per-site daily screen-time limits.",
    Icon: CalendarIcon,
  },
  {
    title: "Stealth Tab Camouflage",
    description:
      "Disguise open locked tabs with customizable workplace titles and crisp built-in icons.",
    Icon: MaskIcon,
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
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
            Powerful Features
          </span>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Advanced Security.{" "}
            <span className="text-accent">Total Control.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Stay protected with instant Alt+Shift+L panic locking, smart daily
            time limits, anti-removal shields, and offline-first controls.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {FEATURES.map(({ title, description, Icon }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="group flex items-start gap-4 rounded-2xl border border-border bg-background/60 p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-blue-300/80 hover:bg-surface hover:shadow-md dark:hover:border-blue-800/70"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/15 to-blue-600/5 text-accent ring-1 ring-blue-500/15 transition-colors group-hover:from-blue-600 group-hover:to-blue-700 group-hover:text-white">
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-foreground">
                  {title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted sm:text-[13px]">
                  {description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
