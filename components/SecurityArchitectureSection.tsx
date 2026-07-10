import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";

const TECHNICAL_SPECS = [
  { label: "Data Storage", value: "Local browser profile only" },
  { label: "Credential Protection", value: "Salted local hashing (no plaintext)" },
  { label: "Icon Privacy", value: "Bundled SVG & letter marks by default" },
  { label: "Brute-Force Defense", value: "Escalating cooldown (15s–5m)" },
  { label: "PIN Recovery", value: "Offline 16-character backup key" },
  { label: "Backups", value: "Local JSON export & restore" },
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
              WebVault stores your blocklist, schedules, and hashed PINs
              strictly inside your browser on your own device.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Even unlisted website icons are rendered locally using built-in
              brand marks and letter monograms—so external icon servers never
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
                  Privacy &amp; Security Guarantees
                </span>
              </div>
              <dl className="divide-y divide-border">
                {TECHNICAL_SPECS.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-3.5 text-xs"
                  >
                    <dt className="text-muted">{spec.label}</dt>
                    <dd className="font-medium text-foreground">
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
