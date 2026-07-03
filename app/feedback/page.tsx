import type { Metadata } from "next";
import Link from "next/link";
import { FeedbackForm } from "@/components/FeedbackForm";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Feedback & Support",
  description:
    "Contact WebVault support, report a bug, or suggest a new feature.",
};

export default function FeedbackPage() {
  return (
    <SiteShell activePath="/feedback">
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Support
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Feedback & Support
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Report an issue with a blocked site, suggest an improvement, or
              ask a question about how WebVault works.
            </p>

            <div className="mt-8 space-y-4 border-t border-border pt-6 text-xs">
              <div>
                <p className="font-medium text-foreground">Direct Email</p>
                <a
                  href="mailto:bhupeshdewangan2004@gmail.com"
                  className="mt-1 inline-block font-mono text-muted underline decoration-border underline-offset-4 hover:text-foreground"
                >
                  bhupeshdewangan2004@gmail.com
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
