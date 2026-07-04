"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckIcon, MailIcon } from "@/components/Icons";

const UNINSTALL_REASONS = [
  "Hard to set up or configure",
  "A website was not blocked as expected",
  "Missing a feature I needed",
  "Switched to another blocker or tool",
  "Only trying it out / temporary uninstall",
  "Questions about browser permissions",
  "Other",
] as const;

const BROWSERS = ["Chrome", "Edge", "Firefox", "Opera", "Other"] as const;

export function UninstallForm() {
  const [selectedReasons, setSelectedReasons] = useState<string[]>([]);
  const [browser, setBrowser] = useState<string>("Chrome");
  const [email, setEmail] = useState<string>("");
  const [details, setDetails] = useState<string>("");
  const [website, setWebsite] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const toggleReason = (reason: string) => {
    setSelectedReasons((prev) =>
      prev.includes(reason)
        ? prev.filter((item) => item !== reason)
        : [...prev, reason]
    );
    if (error) setError(null);
  };

  const mailtoFallbackHref = `mailto:bhupeshdewangan2004@gmail.com?subject=${encodeURIComponent(
    `[WebVault Uninstall] ${browser}`
  )}&body=${encodeURIComponent(
    `Reasons: ${selectedReasons.join(", ") || "Not specified"}\nBrowser: ${browser}${
      email.trim() ? `\nReply-to: ${email.trim()}` : ""
    }\n\nNotes:\n${details.trim() || "None"}`
  )}`;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (selectedReasons.length === 0 && details.trim().length === 0) {
      setError("Please select at least one reason or leave a short note.");
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/uninstall", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reasons: selectedReasons,
          browser,
          email: email.trim(),
          details: details.trim(),
          website,
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        setError(
          data?.error ||
            "Could not send your response right now. Please try again or email directly."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setError(
        "Network error while sending your response. Please try again or use the direct email link below."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-lg border border-border bg-surface p-6 sm:p-8">
        <div className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface-muted text-foreground">
          <CheckIcon className="h-5 w-5" />
        </div>
        <h2 className="mt-4 text-lg font-semibold text-foreground">
          Thank you for the feedback
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Your response has been sent directly to the WebVault developer. Every
          note helps make the extension more reliable.
        </p>

        <div className="mt-5 rounded-md border border-border bg-surface-muted p-4 text-xs text-muted">
          <p className="font-mono text-foreground">
            Browser: {browser}
            {selectedReasons.length > 0
              ? ` · Reasons: ${selectedReasons.join(", ")}`
              : ""}
          </p>
          {details.trim() ? (
            <p className="mt-2 whitespace-pre-wrap text-foreground">
              {details.trim()}
            </p>
          ) : null}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex h-9 items-center rounded-md border border-border bg-surface px-4 text-xs font-medium text-foreground transition-colors hover:bg-surface-muted"
          >
            Back to WebVault
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-border bg-surface p-6 sm:p-8"
      noValidate
    >
      {/* Bot honeypot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="uninstall-website">Website</label>
        <input
          id="uninstall-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="space-y-6">
        <div>
          <span className="block text-xs font-medium text-foreground">
            What made you uninstall WebVault?{" "}
            <span className="font-normal text-muted">(select any)</span>
          </span>
          <div className="mt-3 space-y-2">
            {UNINSTALL_REASONS.map((reason) => {
              const checked = selectedReasons.includes(reason);
              return (
                <label
                  key={reason}
                  className={`flex cursor-pointer items-center gap-3 rounded-md border px-3.5 py-2.5 text-sm transition-colors ${
                    checked
                      ? "border-accent bg-accent/10 text-foreground"
                      : "border-border bg-surface text-foreground hover:bg-surface-muted"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleReason(reason)}
                    className="h-4 w-4 accent-blue-600"
                  />
                  <span>{reason}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="uninstall-browser"
              className="block text-xs font-medium text-foreground"
            >
              Browser
            </label>
            <select
              id="uninstall-browser"
              value={browser}
              onChange={(e) => setBrowser(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-md border border-border bg-surface px-3 text-sm text-foreground outline-none transition-colors focus:border-accent"
            >
              {BROWSERS.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="uninstall-email"
              className="block text-xs font-medium text-foreground"
            >
              Email for follow-up{" "}
              <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id="uninstall-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 h-10 w-full rounded-md border border-border bg-surface px-3 text-sm text-foreground placeholder:text-zinc-400 outline-none transition-colors focus:border-accent"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="uninstall-details"
              className="block text-xs font-medium text-foreground"
            >
              Anything else we should know?{" "}
              <span className="font-normal text-muted">(optional)</span>
            </label>
            <span className="font-mono text-[11px] text-muted">
              {details.length}/1500
            </span>
          </div>
          <textarea
            id="uninstall-details"
            rows={4}
            maxLength={1500}
            value={details}
            onChange={(e) => {
              setDetails(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Let us know what didn't work or what you expected..."
            className="mt-1.5 w-full resize-y rounded-md border border-border bg-surface px-3 py-2.5 text-sm leading-relaxed text-foreground placeholder:text-zinc-400 outline-none transition-colors focus:border-accent"
          />
        </div>

        {error && (
          <div
            role="alert"
            className="flex flex-col gap-2 rounded-md border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300 sm:flex-row sm:items-center sm:justify-between"
          >
            <span>{error}</span>
            <a
              href={mailtoFallbackHref}
              className="inline-flex shrink-0 items-center gap-1.5 font-medium underline hover:no-underline"
            >
              <MailIcon className="h-3.5 w-3.5" />
              <span>Send via Email App</span>
            </a>
          </div>
        )}

        <div className="flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">
            Submissions are read directly by the developer.
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex h-10 cursor-pointer items-center justify-center rounded-md bg-accent px-5 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Sending..." : "Send Feedback"}
          </button>
        </div>
      </div>
    </form>
  );
}
