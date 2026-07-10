import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  LayersIcon,
  LockIcon,
  MaskIcon,
  ShieldCheckIcon,
  SlidersIcon,
} from "@/components/Icons";
import { InstallCtaButton } from "@/components/InstallCtaButton";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "All Features",
  description:
    "Complete feature guide for WebVault v1.0.1: domain locking, 3-tier PINs, biometrics, duress defense, focus schedules, tab camouflage, tamper protection, and JSON backup.",
};

interface FeatureCategory {
  id: string;
  index: string;
  title: string;
  summary: string;
  items: readonly {
    name: string;
    detail: string;
    tag?: string;
  }[];
}

const FEATURE_CATEGORIES: readonly FeatureCategory[] = [
  {
    id: "locking",
    index: "01",
    title: "Website Access Control & Lock Modes",
    summary:
      "Decide which websites stay locked and how each domain behaves when opened or left idle.",
    items: [
      {
        name: "Domain & Subdomain Coverage",
        detail:
          "Adding an apex domain such as youtube.com automatically covers subdomains including m.youtube.com and music.youtube.com.",
      },
      {
        name: "In-Page Frosted Privacy Blur",
        detail:
          "Shields restricted tabs behind Light (16px), Medium (28px), or Heavy (45px) frosted blur while preserving your page URL and scroll state.",
        tag: "Default",
      },
      {
        name: "Full-Page Redirection Mode",
        detail:
          "Navigates restricted URLs to WebVault's isolated lock screen before page content renders—configurable globally or per domain.",
      },
      {
        name: "Per-Site Policy Overrides",
        detail:
          "Customize unlock duration, lock-on-tab-switch, lock-on-tab-close, daily limits, or lock mode per website from the Policy Drawer.",
      },
      {
        name: "Category Catalog & Search",
        detail:
          "Quickly add popular preset sites across Social and Entertainment categories or search and filter your protected domain list.",
      },
      {
        name: "Safe Decoy Vault View",
        detail:
          "Conceals your real protected domains and displays harmless decoy entries whenever the dashboard is unlocked using your Duress PIN.",
      },
    ],
  },
  {
    id: "credentials",
    index: "02",
    title: "Credentials, Biometrics & Coercion Defense",
    summary:
      "Multi-tier authentication designed to keep everyday unlocking fast without exposing security controls.",
    items: [
      {
        name: "Master PIN & Dashboard Gate",
        detail:
          "Optionally require your Master PIN before opening WebVault's dashboard so no one else can modify your blocklist or rules.",
      },
      {
        name: "Isolated Common Website PIN",
        detail:
          "Set a dedicated daily browsing PIN for unlocking websites in public—strictly blocked from opening dashboard security settings.",
      },
      {
        name: "Per-Site Custom PINs",
        detail:
          "Assign an independent custom PIN to high-sensitivity websites (banking, email, private portals) overriding the daily website PIN.",
      },
      {
        name: "Windows Hello & Apple Touch ID",
        detail:
          "Enroll on-device WebAuthn credentials locally for 1-touch verification on locked websites and the WebVault dashboard.",
      },
      {
        name: "Emergency Duress PIN",
        detail:
          "Enter a secondary emergency PIN under pressure to redirect to a safe decoy URL, open the Decoy Vault, or close the tab immediately.",
      },
      {
        name: "Exponential Brute-Force Cooldown & Recovery Key",
        detail:
          "Repeated wrong PIN entries trigger escalating cooldown delays (15s up to 5 minutes). Forgot your PIN? Reset offline using your 16-char Recovery Key.",
      },
    ],
  },
  {
    id: "timing",
    index: "03",
    title: "Focus Schedules & Screen-Time Control",
    summary:
      "Automate when sites stay restricted and limit daily browsing time without permanently blocking domains.",
    items: [
      {
        name: "Weekday & Weekend Focus Windows",
        detail:
          "Lock selected websites automatically only during chosen days of the week and working hours.",
      },
      {
        name: "Overnight Schedules",
        detail:
          "Supports late-night focus intervals crossing midnight (for example 22:00 to 06:00).",
      },
      {
        name: "Timed Unlock Passes",
        detail:
          "Grant temporary passes for 15 minutes, 30 minutes, 1 hour, or the active browser session only.",
      },
      {
        name: "Auto-Lock on Close & Idle",
        detail:
          "Revoke active passes automatically when a locked tab closes, the browser exits, or system activity pauses (5m, 10m, 15m, or 30m).",
      },
      {
        name: "Daily Minute Limits & Grace Pass",
        detail:
          "Set daily screen-time allowances per site with 5-minute and 1-minute countdown alerts plus an optional 1-time daily grace extension.",
      },
      {
        name: "Master Protection Snooze",
        detail:
          "Temporarily pause WebVault enforcement with a timed snooze timer after Master PIN verification.",
      },
    ],
  },
  {
    id: "stealth",
    index: "04",
    title: "Stealth, Shortcuts & Local-First Privacy",
    summary:
      "Stay discreet in shared offices or libraries without leaking browsing metadata to external servers.",
    items: [
      {
        name: "Tab Camouflage & Built-In Disguises",
        detail:
          "Replace locked tab titles and favicons with authentic office disguises including Google Docs, Sheets, Slides, Wikipedia, GitHub, or Notion.",
      },
      {
        name: "Smart Multi-Disguise & Custom Icons",
        detail:
          "Rotate non-repeating disguises across multiple tabs or upload your own title and custom icon scaled locally to 64×64 PNG.",
      },
      {
        name: "Global Panic \"Boss Key\" (Alt+Shift+L)",
        detail:
          "Instantly revoke all active passes from any tab and either jump to a decoy site, freeze behind blur, or hard lock tabs.",
      },
      {
        name: "Right-Click Context Menu Shortcuts",
        detail:
          "Configure quick right-click browser menu shortcuts to lock current sites, lock hyperlink domains, disguise tabs, or trigger Panic Lock.",
      },
      {
        name: "Offline-First Site Icons",
        detail:
          "External favicon queries are OFF by default. Built-in SVG brand marks and letter monograms keep unlisted domains private.",
        tag: "Privacy Default",
      },
      {
        name: "Clean Toolbar Icon Mode",
        detail:
          "Optionally hide \"PASS\" / \"LOCK\" toolbar text badges for a low-profile browser bar.",
      },
    ],
  },
  {
    id: "tamper",
    index: "05",
    title: "Tamper Shield, Activity & Portable Backups",
    summary:
      "Harden WebVault against accidental removal and keep full control over local sessions and backups.",
    items: [
      {
        name: "Extension Management Interceptor",
        detail:
          "Guards chrome://extensions and browser extension store removal pages behind Master PIN authorization.",
      },
      {
        name: "Auto-Logout Cookies & Panic Wipe",
        detail:
          "Automatically purges session cookies across locked domains if tampering is detected—or trigger a manual session purge anytime.",
      },
      {
        name: "Incognito Window Enforcement Monitor",
        detail:
          "Detects whether Incognito permission is disabled so private windows cannot silently bypass your rules.",
      },
      {
        name: "Windows Enterprise Policy Helper",
        detail:
          "Provides optional Administrator PowerShell registry commands to lock extension removal via Chrome's ExtensionInstallForcelist policy.",
      },
      {
        name: "Live Passes & 72-Hour Activity Log",
        detail:
          "View and revoke active unlock passes individually or all at once, and inspect filtered unlock/security logs auto-pruned after 72 hours.",
      },
      {
        name: "Local JSON Export & Restore",
        detail:
          "Export your locked websites list and focus schedule to JSON anytime to migrate across devices or restore after browser resets.",
      },
    ],
  },
] as const;

const CATEGORY_ICONS = [
  LockIcon,
  ShieldCheckIcon,
  CalendarIcon,
  MaskIcon,
  LayersIcon,
] as const;

export default function FeaturesPage() {
  return (
    <SiteShell activePath="/features">
      <div className="border-b border-border bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-muted">
                Extension Capabilities · v1.0.1
              </p>
              <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Every security &amp; focus control inside WebVault.
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                A complete breakdown of WebVault&apos;s local locking engine,
                authentication tiers, stealth options, and anti-tamper tools.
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

          {/* Quick Jump Anchors */}
          <nav
            aria-label="Feature categories"
            className="mt-8 flex flex-wrap gap-2 border-t border-border pt-6"
          >
            {FEATURE_CATEGORIES.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-foreground hover:text-foreground"
              >
                <span className="font-mono text-[11px] text-accent">
                  {cat.index}
                </span>
                <span>{cat.title}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Grouped Feature Sections */}
      <div className="divide-y divide-border bg-background">
        {FEATURE_CATEGORIES.map((category, idx) => {
          const Icon = CATEGORY_ICONS[idx] ?? SlidersIcon;
          return (
            <section
              key={category.id}
              id={category.id}
              className="scroll-mt-20 py-14 sm:py-16"
            >
              <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-4">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-accent">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-muted">
                        Section {category.index}
                      </span>
                    </div>
                    <h2 className="mt-4 text-xl font-bold tracking-tight text-foreground">
                      {category.title}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                      {category.summary}
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
                    {category.items.map((item) => (
                      <div
                        key={item.name}
                        className="rounded-xl border border-border bg-surface p-5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-semibold text-foreground">
                            {item.name}
                          </h3>
                          {item.tag && (
                            <span className="shrink-0 rounded border border-border bg-surface-muted px-2 py-0.5 font-mono text-[10px] font-medium text-muted">
                              {item.tag}
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-muted">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom CTA Strip */}
      <section className="border-t border-border bg-surface py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-start gap-3">
            <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                Have a feature request or browser compatibility question?
              </h2>
              <p className="mt-0.5 text-xs text-muted">
                Read the full permission policy or send suggestions directly to
                the developer.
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
