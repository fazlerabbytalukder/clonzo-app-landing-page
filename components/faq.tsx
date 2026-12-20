"use client";

import { useState } from "react";
import { Reveal } from "./reveal";
import { MinusIcon, PlusIcon, SectionHeading } from "./ui";

const faqs = [
  {
    q: "How does Duplix work?",
    a: "Duplix creates a separate copy of an app you already have installed. Each copy runs in its own space with its own data, so you can sign in to a different account in each one and switch between them in a tap.",
  },
  {
    q: "Can I clone every app?",
    a: "Most popular apps work, including WhatsApp, Instagram, Facebook, TikTok and Telegram. A few apps block running in a second copy, and those may not work as expected.",
  },
  {
    q: "How many clones can I make?",
    a: "The free plan includes two cloned apps. Premium removes the limit, and you can make several copies of the same app at once.",
  },
  {
    q: "Is Duplix free?",
    a: "Yes. Duplix is free to download and use with two cloned apps and ads. Premium adds unlimited clones, App lock, the calculator disguise and removes ads.",
  },
  {
    q: "What does App lock do?",
    a: "App lock asks for your PIN or fingerprint before Duplix opens, so your cloned accounts stay private even if someone else picks up your phone.",
  },
  {
    q: "What is “disguise as calculator”?",
    a: "With this option on, Duplix appears on your home screen as a working calculator. Enter your PIN to open your clones; anyone else just sees a calculator.",
  },
  {
    q: "Can I rename a clone or change its icon?",
    a: "Yes. Give each clone a name like “Work” or “Personal” and pick an icon colour, so you always know which account you're opening. You can also add a clone to your home screen as a shortcut.",
  },
  {
    q: "How do I cancel Premium?",
    a: "Premium is billed through Google Play. You can cancel at any time from your Google Play subscriptions, and Premium stays active until the end of the period you've paid for.",
  },
  {
    q: "How do I contact support?",
    a: "Open Settings → Contact us in the app to call, email, or message the team on WhatsApp or Telegram. Most replies arrive within two hours.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 pt-[140px] max-lg:pt-24">
      <div className="mx-auto grid max-w-[1200px] grid-cols-[0.8fr_1.2fr] gap-16 px-7 max-lg:grid-cols-1 max-lg:gap-10 max-sm:px-4 xl:max-w-[1280px]">
        <Reveal>
          <div className="sticky top-28">
            <SectionHeading
              align="left"
              eyebrow="FAQ"
              title="Questions, answered"
              text="Everything you need to know about cloning apps with Duplix. Can't find your answer? We're happy to help."
            />
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-primary hover:underline"
            >
              Contact support →
            </a>
          </div>
        </Reveal>

        <div className="flex flex-col gap-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`rounded-tile bg-card ring-1 transition-shadow duration-300 ${
                  isOpen ? "shadow-card ring-primary/25" : "ring-line"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    id={`faq-q-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-heading text-[17px] font-semibold tracking-[-0.01em] text-ink max-sm:px-5 max-sm:text-[16px]"
                  >
                    {f.q}
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                        isOpen ? "bg-primary text-white" : "bg-lavender-soft text-primary"
                      }`}
                    >
                      {isOpen ? <MinusIcon className="size-4" /> : <PlusIcon className="size-4" />}
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className={`grid transition-[grid-template-rows] duration-400 ease-out-quart ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-[15px] leading-[1.65] max-sm:px-5">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
