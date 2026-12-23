"use client";

import { useEffect, useState } from "react";
import { Reveal } from "./reveal";
import {
  CopyIcon,
  MinusIcon,
  PencilIcon,
  Phone,
  PlusIcon,
  SectionHeading,
  ShortcutIcon,
} from "./ui";

const appImg = "size-9 rounded-full bg-white p-0.5 shadow-card";

/** Small picture of what happens in each step. */
const visuals = [
  <span key="pick" className="flex -space-x-2.5">
    {["whatsapp", "instagram", "telegram"].map((a) => (
      <img key={a} src={`/apps/${a}.svg`} alt="" width={36} height={36} className={appImg} />
    ))}
  </span>,
  <span
    key="name"
    className="flex items-center gap-2 rounded-full bg-white py-1 pr-3.5 pl-1 text-[13px] font-semibold text-ink shadow-card"
  >
    <img src="/apps/whatsapp.svg" alt="" width={28} height={28} className="size-7" />
    Work
  </span>,
  <span
    key="count"
    className="flex items-center gap-3 rounded-full bg-white px-3 py-2 text-[14px] font-bold text-ink shadow-card"
  >
    <MinusIcon className="size-3.5 text-primary" />
    2
    <PlusIcon className="size-3.5 text-primary" />
  </span>,
  <span key="switch" className="flex items-center gap-2">
    {["1", "2"].map((n) => (
      <span key={n} className="relative">
        <img src="/apps/whatsapp.svg" alt="" width={36} height={36} className={appImg} />
        <span className="absolute -right-1 -bottom-1 grid size-[18px] place-items-center rounded-full bg-primary text-[10px] font-bold text-white ring-2 ring-white">
          {n}
        </span>
      </span>
    ))}
  </span>,
];

const steps = [
  {
    icon: PlusIcon,
    title: "Pick your apps",
    text: "Tap New Clone and pick one app or several.",
    screen: "/app/new-clone-picked.webp",
    alt: "Clonzo New Clone screen with several installed apps selected",
  },
  {
    icon: PencilIcon,
    title: "Make it yours",
    text: "Give the clone a name and a picture, or add a lock.",
    screen: "/app/clone-setup-named.webp",
    alt: "Clonzo clone setup screen with a name typed in for the new clone",
  },
  {
    icon: CopyIcon,
    title: "Add more copies",
    text: "Need more? Long-press a clone, set the number and tap Make more.",
    screen: "/app/manage-clone.webp",
    alt: "Clonzo manage clone sheet with a number of copies and a Make more button",
  },
  {
    icon: ShortcutIcon,
    title: "Sign in and switch",
    text: "Open the clone and sign in to your other account.",
    screen: "/app/home-opened-lately.webp",
    alt: "Clonzo home screen listing recently opened clones",
  },
];

const DURATION = 5000;

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (paused || reduce) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % steps.length), DURATION);
    return () => clearTimeout(id);
  }, [active, paused, reduce]);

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
            text="No setup to learn. Pick an app and Clonzo does the rest."
          />
        </Reveal>

        <div
          className="mt-14 grid grid-cols-[1fr_1.1fr] items-stretch gap-6 max-lg:grid-cols-1"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            role="tablist"
            aria-label="Steps"
            aria-orientation="vertical"
            className="flex flex-col rounded-sheet bg-card p-4 ring-1 ring-line max-sm:p-2"
          >
            {steps.map((s, i) => {
              const on = i === active;
              const reached = i <= active;
              return (
                <button
                  key={s.title}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  className={`relative flex flex-1 cursor-pointer items-center gap-5 rounded-tile px-5 py-6 text-left transition-colors duration-300 max-sm:gap-3.5 max-sm:px-3 max-sm:py-5 ${
                    on ? "bg-lavender-soft" : "hover:bg-canvas"
                  }`}
                >
                  {/* line to the next step; fills while this step plays */}
                  {i < steps.length - 1 && (
                    <span className="absolute top-[calc(50%+36px)] left-[47px] z-[1] h-[calc(100%-72px)] w-0.5 overflow-hidden rounded-full bg-primary/15 max-sm:left-[35px]">
                      {reached && (
                        <span
                          key={`${on}-${paused}`}
                          style={
                            on && !paused && !reduce
                              ? { animation: `step-fill ${DURATION}ms linear forwards` }
                              : undefined
                          }
                          className="block h-full origin-top bg-primary"
                        />
                      )}
                    </span>
                  )}
                  <span
                    className={`grid size-14 shrink-0 place-items-center rounded-[18px] transition-colors duration-300 max-sm:size-12 max-sm:rounded-[15px] ${
                      reached ? "bg-brand text-white" : "bg-lavender-soft text-primary"
                    }`}
                  >
                    <s.icon className="size-6 max-sm:size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-semibold text-primary">Step {i + 1}</span>
                    <span className="mt-0.5 block font-heading text-[18px] leading-[1.3] font-bold tracking-[-0.01em] text-ink max-sm:text-[16px]">
                      {s.title}
                    </span>
                    <span className="mt-1.5 block max-w-[300px] text-[14.5px] leading-[1.55] text-muted max-sm:text-[14px]">
                      {s.text}
                    </span>
                  </span>
                  <span aria-hidden="true" className="shrink-0 max-sm:hidden">
                    {visuals[i]}
                  </span>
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
