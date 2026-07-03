import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { UninstallForm } from "@/components/UninstallForm";

export const metadata: Metadata = {
  title: "Uninstall Feedback",
  description:
    "Share quick feedback after uninstalling the WebVault browser extension.",
};

export default function UninstallPage() {
  return (
    <SiteShell activePath="/uninstall">
      <div className="mx-auto max-w-2xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="font-mono text-xs uppercase tracking-wider text-muted">
          Exit Survey
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          You&apos;ve uninstalled WebVault
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Thanks for giving WebVault a try. All locked site rules and PIN hashes
          stored locally by the extension are cleared when you remove it. If
          something didn&apos;t work as expected, a quick note below helps fix
          it for the next release.
        </p>

        <div className="mt-8">
          <UninstallForm />
        </div>

        <p className="mt-6 text-xs text-muted">
          Need help reinstalling or recovering access?{" "}
          <Link
            href="/feedback"
            className="text-foreground underline decoration-border underline-offset-4 hover:text-accent"
          >
            Contact support
          </Link>
          .
        </p>
      </div>
    </SiteShell>
  );
}
