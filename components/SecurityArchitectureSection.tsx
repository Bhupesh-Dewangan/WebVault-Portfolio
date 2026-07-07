import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";

const TECHNICAL_SPECS = [
  { label: "Extension Runtime", value: "Manifest V3 (Zero remote code)" },
  { label: "PIN & Key Hashing", value: "Salted SHA-256 (Web Crypto API)" },
  { label: "Icon Privacy", value: "Local SVG & monograms by default" },
  { label: "Brute-Force Defense", value: "Exponential cooldown (15s–300s)" },
  { label: "Recovery Mechanism", value: "Offline 16-char Crockford key" },
  { label: "Portability", value: "Local JSON export & restore" },
] as const;

export function SecurityArchitectureSection() {
  return (
    <section
      id="security"
      className="scroll-mt-20 border-b border-border bg-background py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Nothing leaves your browser profile.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Privacy tools should never become a tracking vector themselves.
              WebVault stores your blocklist, schedules, and salted credential
              hashes strictly inside{" "}
              <code className="font-mono text-xs text-foreground">
                chrome.storage.local
              </code>
              .
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Even unlisted website icons are rendered locally using built-in
              SVG marks and letter monograms—so external icon servers never
              receive the list of domains you lock unless you opt in.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/privacy"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-xs font-semibold text-foreground transition-colors hover:bg-surface-muted"
              >
                <span>Inspect browser permissions</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/uninstall"
                className="text-xs font-medium text-muted underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
              >
                View offboarding survey
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl border border-border bg-surface">
              <div className="border-b border-border px-5 py-3.5">
                <span className="font-mono text-xs font-medium text-muted">
                  Under the hood · Architecture summary
                </span>
              </div>
              <dl className="divide-y divide-border">
                {TECHNICAL_SPECS.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-3.5 text-xs"
                  >
                    <dt className="text-muted">{spec.label}</dt>
                    <dd className="font-mono font-medium text-foreground">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
