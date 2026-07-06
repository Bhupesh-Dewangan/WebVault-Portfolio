import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChromeIcon } from "@/components/Icons";

interface SiteShellProps {
  activePath: "/" | "/feedback" | "/uninstall" | "/privacy";
  children: ReactNode;
}

const NAV_LINKS = [
  { href: "/#features", label: "Features", match: null },
  { href: "/#security", label: "Security", match: null },
  { href: "/#faqs", label: "FAQs", match: null },
  { href: "/feedback", label: "Support", match: "/feedback" },
  { href: "/privacy", label: "Privacy", match: "/privacy" },
] as const;

/** Shared sticky navigation shell and footer across all WebVault pages. */
export function SiteShell({ activePath, children }: SiteShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/80 bg-surface/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/webvault-icon.png"
              alt="WebVault"
              width={32}
              height={32}
              className="rounded-lg shadow-xs"
              priority
            />
            <span className="text-base font-bold tracking-tight text-foreground">
              WebVault
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 text-sm md:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = item.match === activePath;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    isActive
                      ? "font-semibold text-accent"
                      : "font-medium text-muted transition-colors hover:text-foreground"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/feedback"
              className="text-xs font-medium text-muted transition-colors hover:text-foreground md:hidden"
            >
              Support
            </Link>
            <Link
              href="/#how-it-works"
              className="inline-flex h-9 items-center gap-2 rounded-full bg-accent px-4 text-xs font-semibold text-white shadow-sm transition-all hover:bg-accent-hover active:scale-[0.98]"
            >
              <ChromeIcon className="h-4 w-4 shrink-0" />
              <span>Add to Chrome</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/" className="flex items-center gap-2">
                <Image
                  src="/webvault-icon.png"
                  alt="WebVault"
                  width={26}
                  height={26}
                  className="rounded-md"
                />
                <span className="text-sm font-bold tracking-tight text-foreground">
                  WebVault
                </span>
              </Link>
              <span className="hidden h-4 w-px bg-border sm:inline-block" />
              <span className="text-xs text-muted">
                Lock Smart. Browse Safe.
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted">
              <Link
                href="/#features"
                className="transition-colors hover:text-foreground"
              >
                Features
              </Link>
              <Link
                href="/privacy"
                className="transition-colors hover:text-foreground"
              >
                Privacy Policy
              </Link>
              <Link
                href="/uninstall"
                className="transition-colors hover:text-foreground"
              >
                Uninstall Survey
              </Link>
              <Link
                href="/feedback"
                className="transition-colors hover:text-foreground"
              >
                Support
              </Link>
              <Link
                href="/#how-it-works"
                className="inline-flex h-8 items-center gap-1.5 rounded-full bg-accent px-3.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-accent-hover"
              >
                <ChromeIcon className="h-3.5 w-3.5 shrink-0" />
                <span>Add to Chrome</span>
              </Link>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 WebVault. Built by Bhupesh Dewangan.</span>
            <a
              href="mailto:bhupeshdewangan2004@gmail.com"
              className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
            >
              bhupeshdewangan2004@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
