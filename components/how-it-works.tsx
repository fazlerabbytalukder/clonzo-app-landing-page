"use client";

import { useEffect, useState } from "react";
import { Reveal } from "./reveal";
import { Phone, SectionHeading } from "./ui";

const steps = [
  {
    title: "Pick your apps",
    text: "Tap + and choose from popular or installed apps. Search the list, or select several and clone them together.",
    screen: "/app/home-3.png",
    alt: "Add clone screen with popular and installed apps",
  },
  {
    title: "Make it yours",
    text: "Keep the original icon or use a photo, give the clone a name like “TikTok Personal” and switch on app lock.",
    screen: "/app/home-6.png",
    alt: "Rename clone sheet with quick names Personal, Work, Business and Second",
  },
  {
    title: "Choose how many",
    text: "Need more than one? Use + and − to set the number of copies, then clone them all in one tap.",
    screen: "/app/home-5.png",
    alt: "Clone actions sheet with a stepper set to 12 and a Clone 12 copies button",
  },
  {
    title: "Sign in and switch",
    text: "Open the clone and sign in to your other account. Both stay signed in, one tap apart on your Duplix home.",
    screen: "/app/home-2.png",
    alt: "Duplix home screen with recently used apps and all clones",
  },
];

const DURATION = 5000;

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % steps.length), DURATION);
    return () => clearTimeout(id);
  }, [active, paused]);

  return (
    <section id="how-it-works" className="scroll-mt-20 pt-[140px] max-lg:pt-24">
      <div className="mx-auto max-w-[1200px] px-7 max-sm:px-4 xl:max-w-[1280px]">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title={
              <>
                Your second account in <span className="text-gradient">four steps</span>
              </>
            }
            text="No setup to learn. If you can install an app, you can clone one."
          />
        </Reveal>

        <div
          className="mt-14 grid grid-cols-[1fr_1.1fr] items-center gap-10 max-lg:grid-cols-1"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div role="tablist" aria-label="Steps" className="flex flex-col gap-3">
            {steps.map((s, i) => {
              const on = i === active;
              return (
                <button
                  key={s.title}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  className={`relative flex cursor-pointer gap-4 overflow-hidden rounded-tile p-5 text-left transition-[background-color,box-shadow] duration-300 ${
                    on ? "bg-card shadow-float ring-1 ring-primary/30" : "ring-1 ring-transparent hover:bg-card/60"
                  }`}
                >
                  <span
                    className={`grid size-9 shrink-0 place-items-center rounded-full font-heading text-[14px] font-bold transition-colors duration-300 ${
                      on ? "bg-brand text-white shadow-glow" : "bg-lavender-soft text-primary"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-heading text-[18px] font-bold tracking-[-0.01em] text-ink">
                      {s.title}
                    </span>
                    <span
                      className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                        on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <span className="min-h-0 overflow-hidden">
                        <span className="block pt-1.5 text-[15px] leading-[1.6] text-muted">
                          {s.text}
                        </span>
                      </span>
                    </span>
                  </span>
                  {on && (
                    <span className="absolute inset-x-5 bottom-0 h-[3px] overflow-hidden rounded-full bg-lavender-soft">
                      <span
                        key={`${active}-${paused}`}
                        style={{
                          animation: `step-progress ${DURATION}ms linear forwards`,
                          animationPlayState: paused ? "paused" : "running",
                        }}
                        className="block h-full origin-left bg-primary"
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="relative flex min-h-[640px] items-center justify-center overflow-hidden rounded-sheet bg-[radial-gradient(60%_50%_at_50%_45%,#ffffff_0%,#ffffff00_70%),linear-gradient(160deg,#ece9ff,#d9d3ff)] py-12 max-md:min-h-[560px] max-sm:min-h-[480px]">
            <div className="absolute top-1/2 left-1/2 size-[520px] -translate-1/2 rounded-full border border-white max-sm:size-[380px]" />
            <div className="absolute top-1/2 left-1/2 size-[760px] -translate-1/2 rounded-full border border-white/70 max-sm:size-[560px]" />
            <div className="relative w-[260px] max-sm:w-[210px]">
              {steps.map((s, i) => (
                <div
                  key={s.screen}
                  aria-hidden={i !== active}
                  className={`transition-[opacity,transform] duration-500 ease-out ${
                    i === active ? "relative opacity-100" : "absolute inset-0 translate-y-4 scale-95 opacity-0"
                  }`}
                >
                  <Phone src={s.screen} alt={s.alt} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
