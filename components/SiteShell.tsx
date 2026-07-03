import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

interface SiteShellProps {
  activePath: "/" | "/feedback" | "/uninstall" | "/privacy";
  children: ReactNode;
}

const NAV_LINKS = [
  { href: "/", label: "Overview" },
  { href: "/feedback", label: "Feedback & Support" },
  { href: "/privacy", label: "Privacy" },
] as const;

/** Shared header, main container, and footer across all WebVault pages. */
export function SiteShell({ activePath, children }: SiteShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/webvault-icon.png"
              alt="WebVault"
              width={28}
              height={28}
              className="rounded-md"
              priority
            />
            <span className="text-sm font-semibold tracking-tight">
              WebVault
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="flex items-center gap-5 text-sm sm:gap-6"
          >
            {NAV_LINKS.map((item) => {
              const isActive = item.href === activePath;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    isActive
                      ? "font-medium text-foreground"
                      : "text-muted transition-colors hover:text-foreground"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border bg-surface">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-medium text-foreground">WebVault</span>
            <span>Built by Bhupesh Dewangan</span>
            <a
              href="mailto:bhupeshdewangan2004@gmail.com"
              className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
            >
              bhupeshdewangan2004@gmail.com
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/feedback"
              className="transition-colors hover:text-foreground"
            >
              Support
            </Link>
            <Link
              href="/uninstall"
              className="transition-colors hover:text-foreground"
            >
              Uninstall Survey
            </Link>
            <Link
              href="/privacy"
              className="transition-colors hover:text-foreground"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
