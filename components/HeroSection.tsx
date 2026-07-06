"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { HeroBrowserDemo } from "@/components/HeroBrowserDemo";
import { HeroCanvas3D } from "@/components/HeroCanvas3D";
import { ChromeIcon, ShieldCheckIcon } from "@/components/Icons";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-surface via-background to-background pb-16 pt-12 sm:pb-24 sm:pt-16">
      {/* Subtle architectural radial glow behind hero stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-[-10%] h-[420px] w-[420px] rounded-full bg-blue-500/8 blur-3xl dark:bg-blue-500/12"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-surface px-3.5 py-1.5 text-xs font-semibold text-accent shadow-2xs dark:border-blue-900/60 dark:bg-surface-muted">
            <ShieldCheckIcon className="h-3.5 w-3.5" />
            <span>Your Privacy. Our Priority.</span>
          </span>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl sm:leading-[1.08]">
            Your Digital Privacy, Fully{" "}
            <span className="text-accent">Protected.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
            Take control of your browsing with 3-tier PIN security, hardware
            biometric unlocking, timed temporary passes, and automated focus
            schedules—stored strictly on your device.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/#how-it-works"
              className="inline-flex h-11 items-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 px-6 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:from-blue-700 hover:to-blue-800 active:scale-[0.98]"
            >
              <ChromeIcon className="h-4.5 w-4.5 shrink-0" />
              <span>Add to Chrome</span>
              <span aria-hidden="true" className="text-blue-200">
                &rsaquo;
              </span>
            </Link>

            <Link
              href="/#security"
              className="inline-flex h-11 items-center rounded-full border border-border bg-surface px-5 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted"
            >
              Explore Security
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted">
            <span className="font-mono">Manifest V3</span>
            <span aria-hidden="true" className="text-border">
              •
            </span>
            <span>Zero Tracking &amp; Accounts</span>
            <span aria-hidden="true" className="text-border">
              •
            </span>
            <span>Chrome · Edge · Opera · Firefox</span>
          </div>
        </motion.div>

        {/* Right Interactive Preview + Three.js Backdrop */}
        <div className="relative lg:col-span-6">
          <HeroCanvas3D />
          <HeroBrowserDemo />
        </div>
      </div>
    </section>
  );
}
