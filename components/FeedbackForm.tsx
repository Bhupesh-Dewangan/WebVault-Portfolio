"use client";

import { useState, type FormEvent } from "react";
import { CheckIcon, MailIcon } from "@/components/Icons";

type FeedbackTopic = "bug" | "feature" | "support" | "general";

const TOPICS: { id: FeedbackTopic; label: string; placeholder: string }[] = [
  {
    id: "bug",
    label: "Bug Report",
    placeholder:
      "Describe what happened, which website or feature was involved, and steps to reproduce...",
  },
  {
    id: "feature",
    label: "Feature Request",
    placeholder:
      "What workflow or control would make WebVault more useful for you?",
  },
  {
    id: "support",
    label: "Support Question",
    placeholder:
      "Ask about PIN recovery, focus schedules, tab camouflage, or browser permissions...",
  },
  {
    id: "general",
    label: "General Feedback",
    placeholder: "Share your thoughts on WebVault...",
  },
];

const BROWSERS = ["Chrome", "Edge", "Firefox", "Opera", "Other"] as const;

export function FeedbackForm() {
  const [topic, setTopic] = useState<FeedbackTopic>("bug");
  const [browser, setBrowser] = useState<string>("Chrome");
  const [email, setEmail] = useState<string>("");
  const [subject, setSubject] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [website, setWebsite] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const activeTopic = TOPICS.find((t) => t.id === topic) ?? TOPICS[0];

  const mailtoFallbackHref = `mailto:bhupeshdewangan2004@gmail.com?subject=${encodeURIComponent(
    `[WebVault ${activeTopic.label}] ${subject.trim() || browser}`
  )}&body=${encodeURIComponent(
    `${message.trim()}\n\nBrowser: ${browser}${
      email.trim() ? `\nReply-to: ${email.trim()}` : ""
    }`
  )}`;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (message.trim().length < 10) {
      setError("Please enter at least 10 characters describing your feedback.");
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          browser,
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website,
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        setError(
          data?.error ||
            "Could not send your message right now. Please try again or email directly."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setError(
        "Network error while sending your feedback. Please try again or use the direct email link below."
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
          Feedback sent
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Your message has been delivered directly to the WebVault developer.
          {email.trim()
            ? " Replies will go to the email address you provided."
            : ""}
        </p>

        <div className="mt-5 rounded-md border border-border bg-surface-muted p-4 text-xs text-muted">
          <p className="font-mono text-foreground">
            Topic: {activeTopic.label} · Browser: {browser}
          </p>
          {subject.trim() ? (
            <p className="mt-1">Subject: {subject.trim()}</p>
          ) : null}
          <p className="mt-2 whitespace-pre-wrap text-foreground">
            {message.trim()}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setSubject("");
              setMessage("");
            }}
            className="inline-flex h-9 cursor-pointer items-center rounded-md border border-border bg-surface px-4 text-xs font-medium text-foreground transition-colors hover:bg-surface-muted"
          >
            Write another message
          </button>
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
        <label htmlFor="feedback-website">Website</label>
        <input
          id="feedback-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="space-y-6">
        {/* Topic Selector */}
        <div>
          <span className="block text-xs font-medium text-foreground">
            Topic
          </span>
          <div
            role="radiogroup"
            aria-label="Feedback topic"
            className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4"
          >
            {TOPICS.map((item) => {
              const selected = item.id === topic;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setTopic(item.id)}
                  className={`h-9 cursor-pointer rounded-md border px-3 text-xs font-medium transition-colors ${
                    selected
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-border bg-surface text-muted hover:bg-surface-muted hover:text-foreground"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Browser & Reply Email */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="feedback-browser"
              className="block text-xs font-medium text-foreground"
            >
              Browser
            </label>
            <select
              id="feedback-browser"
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
              htmlFor="feedback-email"
              className="block text-xs font-medium text-foreground"
            >
              Your email <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id="feedback-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 h-10 w-full rounded-md border border-border bg-surface px-3 text-sm text-foreground placeholder:text-zinc-400 outline-none transition-colors focus:border-accent"
            />
          </div>
        </div>

        {/* Short Subject */}
        <div>
          <label
            htmlFor="feedback-subject"
            className="block text-xs font-medium text-foreground"
          >
            Summary <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="feedback-subject"
            type="text"
            maxLength={120}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Short summary of the issue or idea"
            className="mt-1.5 h-10 w-full rounded-md border border-border bg-surface px-3 text-sm text-foreground placeholder:text-zinc-400 outline-none transition-colors focus:border-accent"
          />
        </div>

        {/* Message */}
        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="feedback-message"
              className="block text-xs font-medium text-foreground"
            >
              Details <span className="text-red-600 dark:text-red-400">*</span>
            </label>
            <span className="font-mono text-[11px] text-muted">
              {message.length}/2000
            </span>
          </div>
          <textarea
            id="feedback-message"
            rows={5}
            maxLength={2000}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (error) setError(null);
            }}
            placeholder={activeTopic.placeholder}
            className="mt-1.5 w-full resize-y rounded-md border border-border bg-surface px-3 py-2.5 text-sm leading-relaxed text-foreground placeholder:text-zinc-400 outline-none transition-colors focus:border-accent"
            required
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
            No extension data is attached unless you write it here.
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex h-10 cursor-pointer items-center justify-center rounded-md bg-accent px-5 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Sending..." : "Submit Feedback"}
          </button>
        </div>
      </div>
    </form>
  );
}
