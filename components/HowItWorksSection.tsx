"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRightIcon, ChevronDownIcon } from "@/components/Icons";
import { BrowserBrandIcon, InstallCtaButton } from "@/components/InstallCtaButton";
import { BROWSER_STORE_LIST, resolveInstallTarget } from "@/lib/browserStore";

const STEPS = [
  {
    step: "01",
    title: "Add WebVault to your browser",
    detail:
      "Built for Chrome, Edge, Opera, and Firefox (Manifest V3) with zero external account setup.",
  },
  {
    step: "02",
    title: "Create a PIN & save your Recovery Key",
    detail:
      "During onboarding, download or store your offline 16-character key (WV-XXXX-XXXX-XXXX) in case you ever forget your PIN.",
  },
  {
    step: "03",
    title: "Lock domains & set Incognito access",
    detail:
      "Pick sites from presets or right-click any page, then optionally allow Incognito mode so locks apply in private windows too.",
  },
] as const;

export function HowItWorksSection() {
  const [showManualSteps, setShowManualSteps] = useState(false);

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
              WebVault v1.0.1 builds dedicated Manifest V3 packages for Chrome,
              Edge, Opera, and Firefox.
            </p>

            {/* Browser Store Availability List Driven by .env */}
            <div className="mt-6 rounded-xl border border-border bg-background p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-foreground">
                  Available Browser Builds
                </span>
                <span className="rounded bg-surface-muted px-2 py-0.5 font-mono text-[10px] font-medium text-muted">
                  v1.0.1
                </span>
              </div>

              <div className="mt-3 divide-y divide-border rounded-lg border border-border bg-surface">
                {BROWSER_STORE_LIST.map((store) => {
                  const resolved = resolveInstallTarget(store.id);
                  const hasDirectStoreUrl = Boolean(store.url);
                  const isInstallable = resolved.isExternal;
                  return (
                    <div
                      key={store.id}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <BrowserBrandIcon browser={store.id} />
                        <span className="font-medium text-foreground">
                          {store.name}
                        </span>
                      </div>
                      {isInstallable ? (
                        <a
                          href={resolved.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-accent hover:underline"
                        >
                          <span>
                            {hasDirectStoreUrl ? "Open Store" : "Install via CWS"}
                          </span>
                          <ArrowRightIcon className="h-3 w-3" />
                        </a>
                      ) : (
                        <span className="font-mono text-[11px] text-muted">
                          Pending review
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <InstallCtaButton
                  showArrow
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-accent px-4 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
                />
                <Link
                  href="/feedback"
                  className="inline-flex h-9 items-center rounded-lg border border-border bg-surface px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-surface-muted"
                >
                  Request ZIP
                </Link>
                <button
                  type="button"
                  onClick={() => setShowManualSteps((prev) => !prev)}
                  aria-expanded={showManualSteps}
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-xs font-medium text-muted transition-colors hover:bg-surface-muted hover:text-foreground"
                >
                  <span>Unpacked Guide</span>
                  <ChevronDownIcon
                    className={`h-3.5 w-3.5 transition-transform ${
                      showManualSteps ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>

              <AnimatePresence initial={false}>
                {showManualSteps && (
                  <motion.ol
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="mt-4 list-decimal space-y-1.5 overflow-hidden border-t border-border pt-3 pl-4 text-xs leading-relaxed text-muted"
                  >
                    <li>Extract the Chrome release `.zip` folder to disk.</li>
                    <li>
                      Open{" "}
                      <code className="font-mono text-foreground">
                        chrome://extensions
                      </code>{" "}
                      and enable{" "}
                      <strong className="text-foreground">Developer mode</strong>.
                    </li>
                    <li>
                      Click{" "}
                      <strong className="text-foreground">Load unpacked</strong>{" "}
                      and select the extracted folder.
                    </li>
                  </motion.ol>
                )}
              </AnimatePresence>
            </div>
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
