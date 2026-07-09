"use client";

import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import { BrowserBrandIcon, InstallCtaButton } from "@/components/InstallCtaButton";
import {
  BROWSER_STORE_LIST,
  resolveInstallTarget,
  useDetectedBrowser,
} from "@/lib/browserStore";

const STEPS = [
  {
    step: "01",
    title: "Add WebVault to your browser",
    detail:
      "Install from your browser's official extension store with zero account creation.",
  },
  {
    step: "02",
    title: "Create a PIN & save your Recovery Key",
    detail:
      "During onboarding, store your offline 16-character key (WV-XXXX-XXXX-XXXX) in case you ever forget your PIN.",
  },
  {
    step: "03",
    title: "Lock domains & set Incognito access",
    detail:
      "Pick sites from presets or right-click any page, then optionally allow Incognito mode so locks apply in private windows too.",
  },
] as const;

export function HowItWorksSection() {
  const detected = useDetectedBrowser();
  const detectedTarget = resolveInstallTarget(detected);
  const configuredStores = BROWSER_STORE_LIST.filter(
    (store) => resolveInstallTarget(store.id).isExternal
  );

  return (
    <section
      id="get-webvault"
      className="scroll-mt-20 border-b border-border bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Get started in three steps.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              WebVault v1.0.1 is built natively for Chromium and Firefox
              Manifest V3 extension stores.
            </p>

            {/* Show store links when .env provides URLs; show pending notice ONLY when missing */}
            {configuredStores.length > 0 ? (
              <div className="mt-6 rounded-xl border border-border bg-background p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-foreground">
                    Official Store Listings
                  </span>
                  <span className="rounded bg-surface-muted px-2 py-0.5 font-mono text-[10px] font-medium text-muted">
                    v1.0.1
                  </span>
                </div>

                <div className="mt-3 divide-y divide-border rounded-lg border border-border bg-surface">
                  {configuredStores.map((store) => {
                    const resolved = resolveInstallTarget(store.id);
                    const hasDirectUrl = Boolean(store.url);
                    return (
                      <a
                        key={store.id}
                        href={resolved.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs transition-colors hover:bg-surface-muted/60"
                      >
                        <div className="flex items-center gap-2.5">
                          <BrowserBrandIcon browser={store.id} />
                          <span className="font-medium text-foreground">
                            {store.name}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 font-semibold text-accent">
                          <span>
                            {hasDirectUrl ? store.ctaLabel : "Via Chrome Store"}
                          </span>
                          <ArrowRightIcon className="h-3 w-3" />
                        </span>
                      </a>
                    );
                  })}
                </div>

                {detectedTarget.isExternal ? (
                  <div className="mt-4">
                    <InstallCtaButton
                      showArrow
                      className="inline-flex h-9 items-center gap-2 rounded-lg bg-accent px-4 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
                    />
                  </div>
                ) : (
                  <p className="mt-3 text-xs text-muted">
                    {detected === "firefox"
                      ? "Firefox Add-ons listing is not published yet."
                      : "Official listing for your browser is not added yet."}
                  </p>
                )}
              </div>
            ) : (
              <div className="mt-6 rounded-xl border border-border bg-background p-5">
                <div className="flex items-center gap-2.5">
                  <BrowserBrandIcon browser={detected} className="h-5 w-5 shrink-0" />
                  <span className="text-xs font-semibold text-foreground">
                    Store Listing Pending
                  </span>
                  <span className="ml-auto rounded bg-surface-muted px-2 py-0.5 font-mono text-[10px] font-medium text-muted">
                    v1.0.1
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-muted">
                  Official browser store publication is underway. Try the
                  interactive demo above or reach out if you would like to be
                  notified once the listing goes live.
                </p>

                <div className="mt-4">
                  <Link
                    href="/feedback"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-accent px-4 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
                  >
                    <span>Notify Me / Support</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-border rounded-xl border border-border bg-background/50">
              {STEPS.map((item) => (
                <div
                  key={item.step}
                  className="grid gap-2 p-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <span className="font-mono text-xs font-semibold text-accent sm:col-span-2">
                    Step {item.step}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="text-sm font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-[13px]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
