import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, LockIcon, ShieldCheckIcon } from "@/components/Icons";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "WebVault — Local Website Locker & Focus Extension",
  description:
    "Lock distracting websites behind a PIN or password, enforce focus schedules, and protect browser sessions locally without cloud tracking.",
};

const SPECS = [
  { label: "Extension Spec", value: "Manifest V3" },
  { label: "PIN Hashing", value: "Salted SHA-256 (Web Crypto)" },
  { label: "Data Storage", value: "Local browser storage only" },
  { label: "Browsers", value: "Chrome, Edge, Firefox, Opera" },
  { label: "Telemetry", value: "None — zero tracking" },
] as const;

const CAPABILITIES = [
  {
    index: "01",
    title: "Navigation Blocking & In-Page Overlay",
    summary:
      "Intercepts locked domains before they render or overlays an in-page lock screen. Blocking a root domain automatically covers subdomains.",
  },
  {
    index: "02",
    title: "Focus Schedules & Daily Limits",
    summary:
      "Restrict access only during chosen workdays and hours, including overnight schedules, or cap daily browsing minutes per domain.",
  },
  {
    index: "03",
    title: "Temporary Passes & Auto-Lock",
    summary:
      "Unlock a site for 15 minutes, 30 minutes, 1 hour, or the active session, with automatic relock on tab close, browser close, or idle timeout.",
  },
  {
    index: "04",
    title: "Biometrics, Tab Masking & Tamper Protection",
    summary:
      "Supports Windows Hello / Touch ID, custom tab disguises, extension-page PIN protection, and optional secondary duress PIN actions.",
  },
  {
    index: "05",
    title: "Recovery Key & Portable Backups",
    summary:
      "Generates a local 16-character recovery key during setup and lets you export or import your site list and rules as JSON.",
  },
] as const;

export default function HomePage() {
  return (
    <SiteShell activePath="/">
      {/* Editorial Hero */}
      <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Browser Extension · v1.0.1
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl sm:leading-[1.15]">
              Lock distracting websites locally in your browser.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
              WebVault protects chosen websites behind a Master PIN, password,
              or hardware biometric prompt. Set focus schedules, grant timed
              passes when needed, and keep every setting strictly on your own
              device.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/feedback"
                className="inline-flex h-10 items-center gap-2 rounded-md bg-accent px-4 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
              >
                <span>Feedback & Support</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/privacy"
                className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted"
              >
                <span>Privacy Policy</span>
              </Link>
            </div>
          </div>

          {/* Grounded Technical Spec Table */}
          <aside className="lg:col-span-5">
            <div className="rounded-lg border border-border bg-surface">
              <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
                <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                  <LockIcon className="h-3.5 w-3.5 text-muted" />
                  <span>Technical Profile</span>
                </div>
                <span className="font-mono text-xs text-muted">Local-First</span>
              </div>
              <dl className="divide-y divide-border text-sm">
                {SPECS.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-4 px-5 py-3"
                  >
                    <dt className="text-xs text-muted">{row.label}</dt>
                    <dd className="text-right font-mono text-xs font-medium text-foreground">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </section>

      {/* Capabilities List */}
      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-16">
          <div className="max-w-xl">
            <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              Built for quiet, predictable control
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              No accounts, no remote sync servers, and no background analytics.
              Everything runs inside your browser profile.
            </p>
          </div>

          <div className="mt-10 divide-y divide-border border-y border-border">
            {CAPABILITIES.map((item) => (
              <div
                key={item.index}
                className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6"
              >
                <div className="font-mono text-xs text-muted sm:col-span-2 sm:pt-1">
                  {item.index}
                </div>
                <h3 className="text-sm font-semibold text-foreground sm:col-span-4">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted sm:col-span-6">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support & Policy Band */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              href="/feedback"
              className="group flex flex-col justify-between rounded-lg border border-border bg-surface p-6 transition-colors hover:border-zinc-400 dark:hover:border-zinc-600"
            >
              <div>
                <p className="font-mono text-xs text-muted">/feedback</p>
                <h3 className="mt-2 text-base font-semibold text-foreground">
                  Report a bug or request a feature
                </h3>
                <p className="mt-1.5 text-sm text-muted">
                  Send feedback directly to the developer for troubleshooting,
                  site compatibility issues, or feature ideas.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-accent">
                <span>Open feedback form</span>
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>

            <Link
              href="/privacy"
              className="group flex flex-col justify-between rounded-lg border border-border bg-surface p-6 transition-colors hover:border-zinc-400 dark:hover:border-zinc-600"
            >
              <div>
                <div className="flex items-center justify-between">
                  <p className="font-mono text-xs text-muted">/privacy</p>
                  <ShieldCheckIcon className="h-4 w-4 text-muted" />
                </div>
                <h3 className="mt-2 text-base font-semibold text-foreground">
                  How WebVault handles permissions & data
                </h3>
                <p className="mt-1.5 text-sm text-muted">
                  Read the plain-language breakdown of every browser permission
                  WebVault requests and why data stays local.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-accent">
                <span>Read privacy policy</span>
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
