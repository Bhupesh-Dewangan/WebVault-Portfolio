"use client";

import type { ComponentType, SVGProps } from "react";
import { motion } from "motion/react";
import {
  ArrowRightIcon,
  PuzzleIcon,
  ShieldCheckIcon,
  SlidersIcon,
} from "@/components/Icons";

interface StepItem {
  step: string;
  title: string;
  description: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}

const STEPS: readonly StepItem[] = [
  {
    step: "1",
    title: "Install Extension",
    description:
      "Add WebVault to Chrome, Edge, Opera, or Firefox with zero sign-up required.",
    Icon: PuzzleIcon,
  },
  {
    step: "2",
    title: "Set Your Security",
    description:
      "Create your Master PIN, save your offline 16-char Recovery Key, and lock target domains.",
    Icon: SlidersIcon,
  },
  {
    step: "3",
    title: "Browse Privately",
    description:
      "Unlock temporarily when needed while WebVault guards idle tabs and schedules automatically.",
    Icon: ShieldCheckIcon,
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-t border-border/80 bg-background py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="mx-auto max-w-xl text-center"
        >
          <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-accent dark:border-blue-900/60 dark:bg-blue-950/40">
            How It Works
          </span>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Simple &amp; Easy
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
            Get protected in under a minute with zero accounts or cloud setup.
          </p>
        </motion.div>

        <div className="mt-12 grid items-stretch gap-6 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-3">
          {STEPS.map(({ step, title, description, Icon }, index) => (
            <div key={step} className="contents">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="relative flex flex-col items-center rounded-2xl border border-border bg-surface p-6 text-center shadow-2xs"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-accent font-mono text-xs font-bold text-white shadow-xs">
                  {step}
                </span>
                <div className="mt-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-accent ring-1 ring-blue-100 dark:bg-blue-950/40 dark:ring-blue-900/50">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-4 text-sm font-bold text-foreground">
                  {title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-[13px]">
                  {description}
                </p>
              </motion.div>

              {index < STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden items-center justify-center text-muted/60 md:flex"
                >
                  <ArrowRightIcon className="h-5 w-5" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
