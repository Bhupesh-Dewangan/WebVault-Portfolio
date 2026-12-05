"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { CloseIcon, MenuIcon } from "@/components/Icons";
import { InstallCtaButton } from "@/components/InstallCtaButton";
import { MAINTAINER } from "@/lib/maintainer";

interface SiteShellProps {
  activePath: "/" | "/features" | "/feedback" | "/uninstall" | "/privacy";
  children: ReactNode;
}

const NAV_LINKS = [
  { href: "/", label: "Overview", match: "/" },
  { href: "/features", label: "Features", match: "/features" },
  { href: "/privacy", label: "Privacy", match: "/privacy" },
  { href: "/feedback", label: "Support", match: "/feedback" },
] as const;

/** Shared sticky navigation shell and footer across all WebVault pages. */
export function SiteShell({ activePath, children }: SiteShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-surface/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/webvault-icon.png"
              alt="WebVault"
              width={30}
              height={30}
              className="rounded-lg"
              priority
            />
            <span className="text-[15px] font-bold tracking-tight text-foreground">
              WebVault
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 text-[13px] md:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = item.match === activePath;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    isActive
                      ? "font-semibold text-foreground"
                      : "font-medium text-muted transition-colors hover:text-foreground"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <InstallCtaButton
              className="inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-foreground px-3.5 text-xs font-semibold text-background transition-opacity hover:opacity-90"
              iconClassName="h-3.5 w-3.5 shrink-0"
            />

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground md:hidden"
            >
              {mobileMenuOpen ? (
                <CloseIcon className="h-4 w-4" />
              ) : (
                <MenuIcon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Clean Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-border bg-surface px-5 py-4 md:hidden"
          >
            <div className="flex flex-col gap-3 text-sm">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={
                    item.match === activePath
                      ? "font-semibold text-foreground"
                      : "text-muted transition-colors hover:text-foreground"
                  }
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/" className="flex items-center gap-2">
                <Image
                  src="/webvault-icon.png"
                  alt="WebVault"
                  width={24}
                  height={24}
                  className="rounded-md"
                />
                <span className="text-sm font-bold tracking-tight text-foreground">
                  WebVault
                </span>
              </Link>
              <span className="text-xs text-muted">
                Local website locker for Chromium &amp; Firefox.
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted">
              <Link
                href="/features"
                className="transition-colors hover:text-foreground"
              >
                All Features
              </Link>
              <Link
                href="/#get-webvault"
                className="transition-colors hover:text-foreground"
              >
                Install Guide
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
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
            <span>
              © 2026 WebVault · Built by{" "}
              <a
                href={MAINTAINER.website}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent"
              >
                {MAINTAINER.name}
              </a>
            </span>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <a
                href={MAINTAINER.github}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                GitHub
              </a>
              <a
                href={MAINTAINER.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${MAINTAINER.email}`}
                className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
              >
                {MAINTAINER.email}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
