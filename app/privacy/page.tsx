import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { MAINTAINER } from "@/lib/maintainer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for WebVault v1.0.1 browser extension and webvault-official.vercel.app.",
};

const PERMISSIONS = [
  {
    name: "storage",
    purpose:
      "Stores your locked domain list, focus schedules, temporary unlock passes, and salted SHA-256 PIN hashes locally inside your browser profile.",
  },
  {
    name: "webNavigation & tabs",
    purpose:
      "Detects when a tab navigates to a domain on your blocklist so WebVault can display the lock screen or update tab titles when camouflage is enabled.",
  },
  {
    name: "alarms & idle",
    purpose:
      "Expires timed unlock passes on schedule and triggers automatic relock after your chosen period of system inactivity.",
  },
  {
    name: "cookies",
    purpose:
      "Used only when you explicitly enable Tamper Shield cookie clearing or trigger manual session clearing for domains you added to WebVault.",
  },
  {
    name: "contextMenus",
    purpose:
      "Adds right-click shortcuts to lock the current site, relock an unlocked tab, or trigger Tab Camouflage and Panic Lock.",
  },
  {
    name: "<all_urls> (Host Permissions)",
    purpose:
      "Allows WebVault to enforce locks and render the in-page lock overlay on whichever domains you choose to protect.",
  },
] as const;

export default function PrivacyPage() {
  return (
    <SiteShell activePath="/privacy">
      <article className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
        <header className="border-b border-border pb-8">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            Privacy Policy · Extension v1.0.1
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            WebVault Privacy Policy
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            WebVault is built to lock websites locally inside your browser. It
            does not collect browsing history, run analytics, sell user data, or
            sync your settings to remote servers.
          </p>
        </header>

        <div className="mt-8 space-y-10 text-sm leading-relaxed text-muted">
          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">
              1. Local Storage, Credentials &amp; Biometrics
            </h2>
            <p>
              All extension configuration—including the domains you lock, focus
              schedules, daily usage counters, and activity logs (automatically
              pruned after 72 hours)—is stored strictly on your device via the
              browser&apos;s local extension storage API (
              <code className="font-mono text-xs text-foreground">
                chrome.storage.local
              </code>
              ).
            </p>
            <p>
              Master PINs, Common Website PINs, per-site custom PINs, duress
              PINs, and recovery keys are salted and hashed locally using the
              Web Crypto API (SHA-256) and are never stored in plain text or
              transmitted over the network.
            </p>
            <p>
              If you enroll <strong className="text-foreground">Windows Hello</strong>{" "}
              or <strong className="text-foreground">Touch ID</strong>, biometric
              verification runs purely on-device through browser WebAuthn APIs;
              no biometric template or device credential ever leaves your OS.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">
              2. Offline-First Site Icons (No Favicon Leakage)
            </h2>
            <p>
              To protect privacy, external favicon requests are{" "}
              <strong className="text-foreground">disabled by default</strong>{" "}
              (<code className="font-mono text-xs text-foreground">externalFaviconsEnabled: false</code>).
              WebVault renders bundled local SVG brand marks and letter
              monograms so unlisted domains from your lock list are never sent
              to third-party icon servers unless you explicitly enable{" "}
              <em>Fetch External Site Icons</em> under Auto-Lock &amp; Timing.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-base font-semibold text-foreground">
              3. Browser Permissions &amp; Why They Are Needed
            </h2>
            <p>
              WebVault only uses its declared Manifest V3 permissions to perform
              local locking features inside your browser:
            </p>
            <div className="divide-y divide-border rounded-lg border border-border bg-surface">
              {PERMISSIONS.map((perm) => (
                <div key={perm.name} className="p-4">
                  <p className="font-mono text-xs font-medium text-foreground">
                    {perm.name}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {perm.purpose}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">
              4. Website &amp; Feedback Forms
            </h2>
            <p>
              When you choose to submit a bug report, support request, or
              uninstall survey on this website, only the information you
              explicitly enter into the form (such as your message, selected
              browser, or optional reply email) is sent to the developer at{" "}
              <a
                href="mailto:bhupeshdewangan2004@gmail.com"
                className="text-foreground underline decoration-border underline-offset-4 hover:text-accent"
              >
                bhupeshdewangan2004@gmail.com
              </a>{" "}
              so we can respond or fix reported issues.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">
              5. Data Removal &amp; Control
            </h2>
            <p>
              You can export, reset, or clear all local WebVault data at any
              time from the extension&apos;s Options dashboard, or remove all
              stored extension data permanently by uninstalling the extension
              from your browser.
            </p>
          </section>

          <section className="space-y-3 border-t border-border pt-8">
            <h2 className="text-base font-semibold text-foreground">
              6. Contact
            </h2>
            <p>
              WebVault is maintained by{" "}
              <a
                href={MAINTAINER.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline decoration-border underline-offset-4 hover:text-accent"
              >
                {MAINTAINER.name}
              </a>{" "}
              (
              <a
                href={MAINTAINER.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline decoration-border underline-offset-4 hover:text-accent"
              >
                GitHub
              </a>
              ). Questions about this policy or WebVault&apos;s permissions can
              be sent via the{" "}
              <Link
                href="/feedback"
                className="text-foreground underline decoration-border underline-offset-4 hover:text-accent"
              >
                Feedback &amp; Support
              </Link>{" "}
              page or directly to{" "}
              <a
                href={`mailto:${MAINTAINER.email}`}
                className="text-foreground underline decoration-border underline-offset-4 hover:text-accent"
              >
                {MAINTAINER.email}
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </SiteShell>
  );
}
