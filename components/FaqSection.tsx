"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRightIcon, ChevronDownIcon } from "@/components/Icons";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: readonly FaqItem[] = [
  {
    question: "Is WebVault free without signing up for an account?",
    answer:
      "Yes. WebVault requires no account, email registration, or subscription. Every feature—including schedules, biometrics, duress PINs, and tab camouflage—runs locally in your browser.",
  },
  {
    question: "What happens if someone opens an Incognito window?",
    answer:
      "By default Chrome disables extensions in Incognito until you grant permission. Open chrome://extensions, click Details on WebVault, and toggle 'Allow in Incognito'. WebVault's Anti-Removal tab also monitors and warns you if Incognito access is off.",
  },
  {
    question: "How does PIN recovery work if there is no cloud account?",
    answer:
      "During onboarding, WebVault generates a 16-character Recovery Key (WV-XXXX-XXXX-XXXX) and stores its salted SHA-256 hash locally. Click 'Forgot Master PIN?' on any lock screen or dashboard gate to reset your PIN offline using that key.",
  },
  {
    question: "Why keep a separate Daily Website PIN and Master PIN?",
    answer:
      "You may unlock locked sites often during the day. Keeping a separate Common Website PIN prevents someone nearby from seeing your Master PIN—and the daily PIN cannot unlock WebVault's settings dashboard or weaken rules.",
  },
  {
    question: "Does blocking youtube.com also block subdomains?",
    answer:
      "Yes. Adding an apex domain like youtube.com automatically covers subdomains such as m.youtube.com and music.youtube.com.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      className="scroll-mt-20 bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              Common questions
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              Answers about Incognito access, PIN recovery, and browser storage.
            </p>
          </div>
          <Link
            href="/feedback"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
          >
            <span>Ask the developer</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-border border-b border-border">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-foreground transition-colors hover:text-accent"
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
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-8 text-xs leading-relaxed text-muted sm:text-[13px]">
                        {item.answer}
                      </p>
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
