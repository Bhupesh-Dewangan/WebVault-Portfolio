"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDownIcon } from "@/components/Icons";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: readonly FaqItem[] = [
  {
    question: "Is WebVault free to use without creating an account?",
    answer:
      "Yes. WebVault works 100% locally in your browser without accounts, subscriptions, or remote sign-in. Set a Master PIN during first launch and start locking domains right away.",
  },
  {
    question: "Does WebVault work across all websites and Incognito windows?",
    answer:
      "Yes. Blocking a domain (such as youtube.com) automatically covers its subdomains like m.youtube.com or music.youtube.com. You can also grant WebVault Incognito access from chrome://extensions so locks apply in private windows too.",
  },
  {
    question: "Is my data and PIN safe? What if I forget my Master PIN?",
    answer:
      "All PINs and recovery keys are salted and hashed locally using SHA-256 via the Web Crypto API. During setup, WebVault generates an offline 16-character Recovery Key (WV-XXXX-XXXX-XXXX) so you can reset your Master PIN locally anytime.",
  },
  {
    question: "Why does WebVault avoid external site icon servers by default?",
    answer:
      "Querying third-party favicon APIs for unlisted sites can expose which domains you have locked. WebVault ships local SVG brand icons and letter monograms by default, keeping external icon fetching opt-in under Auto-Lock & Timing.",
  },
  {
    question: "What happens if someone tries to tamper with or disable WebVault?",
    answer:
      "When Anti-Removal Shield is enabled, WebVault protects chrome://extensions behind your Master PIN and can optionally clear active cookies on locked domains or trigger an offboarding check if unauthorized tampering occurs.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      className="scroll-mt-20 border-t border-border/80 bg-background py-16 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-accent dark:border-blue-900/60 dark:bg-blue-950/40">
            FAQs
          </span>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-2.5 text-sm text-muted">
            Everything you need to know about local PIN storage, browser
            permissions, and recovery.
          </p>
        </motion.div>

        <div className="mt-10 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-xl border border-border bg-surface shadow-2xs transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-foreground transition-colors hover:bg-surface-muted/50"
                >
                  <span>{item.question}</span>
                  <ChevronDownIcon
                    className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-accent" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-border/60 px-5 pb-4 pt-3 text-xs leading-relaxed text-muted sm:text-[13px]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
