import type { Metadata } from "next";
import Link from "next/link";
import { FeedbackForm } from "@/components/FeedbackForm";
import { SiteShell } from "@/components/SiteShell";
import { MAINTAINER, MAINTAINER_LINKS } from "@/lib/maintainer";

export const metadata: Metadata = {
  title: "Feedback & Support",
  description:
    "Contact WebVault support, report a bug, suggest a new feature, or review quick troubleshooting fixes.",
};

const QUICK_FIXES = [
  {
    q: "Site isn't locking in Incognito windows?",
    a: "Open chrome://extensions, click Details on WebVault, and turn on 'Allow in Incognito'.",
  },
  {
    q: "Forgot your Master PIN?",
    a: "Click 'Forgot Master PIN?' on any lock screen or settings gate and enter your 16-character offline Recovery Key (WV-XXXX-XXXX-XXXX).",
  },
  {
    q: "Why don't chrome:// pages blur like websites?",
    a: "Browsers restrict content overlays on internal system pages—WebVault locks chrome://extensions by redirecting to its standalone lock screen when Tamper Shield is active.",
  },
] as const;

export default function FeedbackPage() {
  return (
    <SiteShell activePath="/feedback">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-8 lg:col-span-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Feedback &amp; Support
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Report an issue with a blocked site, suggest an improvement, or
                ask a question about how WebVault works.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-surface p-5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">
                Quick Fixes
              </h2>
              <dl className="mt-3 divide-y divide-border text-xs">
                {QUICK_FIXES.map((item) => (
                  <div key={item.q} className="py-3 first:pt-0 last:pb-0">
                    <dt className="font-semibold text-foreground">{item.q}</dt>
                    <dd className="mt-1 leading-relaxed text-muted">{item.a}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="space-y-5 border-t border-border pt-6 text-xs">
              <div>
                <p className="font-medium text-foreground">Maintainer</p>
                <p className="mt-1 leading-relaxed text-muted">
                  Independently built and maintained by{" "}
                  <a
                    href={MAINTAINER.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-foreground underline decoration-border underline-offset-4 hover:text-accent"
                  >
                    {MAINTAINER.name}
                  </a>
                  . Reports submitted here go directly to the developer inbox.
                </p>
                <div className="mt-2.5 flex flex-wrap gap-x-3.5 gap-y-1.5">
                  {MAINTAINER_LINKS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-muted underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-medium text-foreground">Direct Email</p>
                <a
                  href={`mailto:${MAINTAINER.email}`}
                  className="mt-1 inline-block font-mono text-muted underline decoration-border underline-offset-4 hover:text-foreground"
                >
                  {MAINTAINER.email}
                </a>
              </div>
              <div>
                <p className="font-medium text-foreground">Privacy Note</p>
                <p className="mt-1 leading-relaxed text-muted">
                  WebVault has no access to your locked websites or PINs. Only
                  the text you submit here is sent.{" "}
                  <Link
                    href="/privacy"
                    className="underline decoration-border underline-offset-4 hover:text-foreground"
                  >
                    Read Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <FeedbackForm />
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
