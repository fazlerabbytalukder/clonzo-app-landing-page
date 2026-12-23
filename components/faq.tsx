"use client";

import { useState } from "react";
import { faqs } from "@/lib/faq";
import { mailto } from "@/lib/site";
import { Reveal } from "./reveal";
import { MinusIcon, PlusIcon, SectionHeading } from "./ui";

/** Answer text, with its one linked phrase (if any) made a link. */
function Answer({ a, link }: (typeof faqs)[number]) {
  if (!link) return a;
  const [before, after] = a.split(link.text);
  const external = link.href.startsWith("http");
  return (
    <>
      {before}
      <a
        href={link.href}
        {...(external ? { target: "_blank", rel: "noopener" } : {})}
        className="font-semibold text-primary underline underline-offset-2"
      >
        {link.text}
      </a>
      {after}
    </>
  );
}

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
              text="Everything you need to know about cloning apps with Clonzo. Can't find your answer? Write to us."
            />
            <a
              href={mailto}
              className="mt-6 inline-flex items-center gap-2 py-2 text-[15px] font-semibold text-primary hover:underline"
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
                    <p className="px-6 pb-6 text-[15px] leading-[1.65] max-sm:px-5">
                      <Answer {...f} />
                    </p>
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
