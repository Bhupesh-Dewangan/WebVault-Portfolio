import type { Metadata } from "next";
import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  FingerprintIcon,
  LayersIcon,
  LockIcon,
  MaskIcon,
  ShieldCheckIcon,
} from "@/components/Icons";
import { InstallCtaButton } from "@/components/InstallCtaButton";
import { SiteShell } from "@/components/SiteShell";
import {
  DETAILED_FEATURE_GROUPS,
  FLAGSHIP_FEATURES,
  type CapabilityIconId,
} from "@/lib/featuresCatalog";

export const metadata: Metadata = {
  title: "All Features",
  description:
    "Complete feature guide for WebVault: domain locking, 3-tier PINs, biometrics, duress defense, focus schedules, tab camouflage, tamper protection, and JSON backup.",
};

const ICON_MAP: Record<CapabilityIconId, ComponentType<SVGProps<SVGSVGElement>>> = {
  lock: LockIcon,
  shield: ShieldCheckIcon,
  clock: ClockIcon,
  fingerprint: FingerprintIcon,
  calendar: CalendarIcon,
  mask: MaskIcon,
  layers: LayersIcon,
};

export default function FeaturesPage() {
  return (
    <SiteShell activePath="/features">
      {/* Header Band */}
      <div className="border-b border-border bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Every security &amp; focus control inside WebVault.
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                Local-first protections built to guard sensitive tabs, limit
                daily distractions, and prevent bypass attempts.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <InstallCtaButton
                showArrow
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-accent px-4 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
              />
              <Link
                href="/#demo"
                className="inline-flex h-10 items-center rounded-lg border border-border bg-surface px-4 text-xs font-medium text-foreground transition-colors hover:bg-surface-muted"
              >
                Try Interactive Demo
              </Link>
            </div>
          </div>

          <nav
            aria-label="Feature sections"
            className="mt-8 flex flex-wrap gap-2 border-t border-border pt-6"
          >
            <a
              href="#highlights"
              className="rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-foreground hover:text-foreground"
            >
              Signature Protections
            </a>
            {DETAILED_FEATURE_GROUPS.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-foreground hover:text-foreground"
              >
                {group.title}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Flagship 2x2 Highlights (Breaks Card Fatigue Before Checklists) */}
      <section id="highlights" className="scroll-mt-20 border-b border-border bg-background py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-xl">
            <h2 className="text-xl font-bold tracking-tight text-foreground">
              Signature protections
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              Four core mechanisms that separate WebVault from simple site-blocker lists.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {FLAGSHIP_FEATURES.map((item) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-border bg-surface p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface-muted/60 text-accent">
                      <Icon className="h-4 w-4" />
                    </span>
                    {item.tag && (
                      <span className="rounded bg-surface-muted px-2 py-0.5 font-mono text-[10px] font-medium text-muted">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-[13px]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Scannable Directory Lists (Dense, Readable, No Repetitive Card Boxes) */}
      <div className="divide-y divide-border bg-surface">
        {DETAILED_FEATURE_GROUPS.map((group) => {
          const Icon = ICON_MAP[group.icon];
          return (
            <section
              key={group.id}
              id={group.id}
              className="scroll-mt-20 py-14 sm:py-16"
            >
              <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-4">
                    <Icon className="h-5 w-5 text-accent" />
                    <h2 className="mt-3 text-xl font-bold tracking-tight text-foreground">
                      {group.title}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                      {group.summary}
                    </p>
                  </div>

                  <dl className="divide-y divide-border border-y border-border lg:col-span-8">
                    {group.items.map((item) => (
                      <div
                        key={item.name}
                        className="grid gap-1.5 py-4 sm:grid-cols-12 sm:gap-6"
                      >
                        <dt className="flex flex-wrap items-baseline gap-2 text-xs font-semibold text-foreground sm:col-span-5 sm:text-sm">
                          <span>{item.name}</span>
                          {item.note && (
                            <span className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-accent">
                              {item.note}
                            </span>
                          )}
                        </dt>
                        <dd className="text-xs leading-relaxed text-muted sm:col-span-7 sm:text-[13px]">
                          {item.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom CTA Strip */}
      <section className="border-t border-border bg-background py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-start gap-3">
            <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                Have a feature request or compatibility question?
              </h2>
              <p className="mt-0.5 text-xs text-muted">
                Review the plain-language permission guide or message the
                developer directly.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/privacy"
              className="inline-flex h-9 items-center rounded-lg border border-border bg-surface px-4 text-xs font-medium text-foreground transition-colors hover:bg-surface-muted"
            >
              Privacy Policy
            </Link>
            <Link
              href="/feedback"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-accent px-4 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              <span>Feedback &amp; Support</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
