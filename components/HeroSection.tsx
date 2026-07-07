"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { HeroBrowserDemo } from "@/components/HeroBrowserDemo";
import { HeroCanvas3D, type DemoVaultStatus } from "@/components/HeroCanvas3D";
import { ArrowRightIcon, ChromeIcon } from "@/components/Icons";

export function HeroSection() {
  const [demoStatus, setDemoStatus] = useState<DemoVaultStatus>("locked");

  return (
    <section className="relative overflow-hidden border-b border-border bg-surface pb-16 pt-12 sm:pb-20 sm:pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            WebVault · v1.0.1 · Local Browser Extension
          </p>

          <h1 className="mt-3.5 text-3xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.08]">
            Lock individual websites behind a local PIN.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
            Keep personal portals, messaging tabs, or time-sink sites protected
            with a daily unlock PIN, Windows Hello, or frosted privacy blur. No
            cloud accounts, no remote sync, and zero telemetry.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/#get-webvault"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              <ChromeIcon className="h-4 w-4 shrink-0" />
              <span>Get WebVault</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>

            <Link
              href="/feedback"
              className="inline-flex h-11 items-center rounded-lg border border-border bg-surface px-5 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted"
            >
              Contact &amp; Support
            </Link>
          </div>

          <p className="mt-6 text-xs text-muted">
            Built for Chrome, Edge, Opera, and Firefox (Manifest V3) ·{" "}
            <Link
              href="/privacy"
              className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
            >
              Read permissions guide
            </Link>
          </p>
        </motion.div>

        {/* Right Interactive Sandbox + State-Reactive Three.js Lattice */}
        <div className="relative lg:col-span-6">
          <HeroCanvas3D status={demoStatus} />
          <HeroBrowserDemo
            status={demoStatus}
            onStatusChange={setDemoStatus}
          />
        </div>
      </div>
    </section>
  );
}
