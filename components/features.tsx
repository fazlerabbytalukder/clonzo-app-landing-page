import type { ReactNode } from "react";
import { Reveal } from "./reveal";
import { ShowcasePanel } from "./deploy-image";
import {
  ArrowRight,
  CalculatorIcon,
  CopyIcon,
  FingerprintIcon,
  GlobeIcon,
  LayersIcon,
  PencilIcon,
  ShortcutIcon,
  StorageIcon,
  SectionHeading,
} from "./ui";

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="group mt-7 inline-flex items-center gap-2 text-[16px] font-semibold text-primary max-sm:mt-5"
    >
      {children}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  );
}

const points = [
  {
    icon: PencilIcon,
    title: "Make it yours.",
    text: "Rename any clone and give it an icon from your gallery or camera.",
  },
  {
    icon: ShortcutIcon,
    title: "Home-screen shortcut.",
    text: "Pin a clone to your home screen and open it like any app.",
  },
  {
    icon: StorageIcon,
    title: "Tidy storage.",
    text: "See what each clone uses, then clear its cache or force stop it.",
  },
];

const grid: {
  icon: (p: { className?: string }) => ReactNode;
  title: string;
  text: string;
  premium?: boolean;
}[] = [
  {
    icon: CopyIcon,
    title: "Clone in a few taps",
    text: "Pick from popular and installed apps, or select several at once and clone them together.",
  },
  {
    icon: LayersIcon,
    title: "A space of its own",
    text: "Every clone keeps its own sign-in, settings and data, apart from the original app and from other clones.",
  },
  {
    icon: FingerprintIcon,
    title: "App lock",
    text: "Lock Duplix with a private PIN, or unlock with your fingerprint in one touch.",
    premium: true,
  },
  {
    icon: CalculatorIcon,
    title: "Disguise as calculator",
    text: "Duplix can look like a calculator. Type your PIN and press = to open it.",
    premium: true,
  },
  {
    icon: PencilIcon,
    title: "Your name, your icon",
    text: "Call a clone “TikTok Personal” or “Work”, and pick its icon so you never mix them up.",
  },
  {
    icon: StorageIcon,
    title: "Storage at a glance",
    text: "See space used per app, split into app, data and cache, and clear what you don't need.",
  },
  {
    icon: ShortcutIcon,
    title: "Shortcuts & sharing",
    text: "Add any clone to your home screen, or share Duplix with a friend in a tap.",
  },
  {
    icon: GlobeIcon,
    title: "Your language, your theme",
    text: "Light or dark mode, in English, Arabic, Bangla, Hindi, Urdu, French, Turkish, Italian, Korean and more.",
  },
];

export function Features() {
  return (
    <section id="features" className="scroll-mt-20">
      <div className="mx-auto max-w-[1200px] px-7 max-sm:px-4 xl:max-w-[1280px]">
        <div className="flex flex-col gap-y-[120px] pt-[120px] max-lg:gap-y-20 max-lg:pt-20 max-sm:gap-y-16">
          {/* Row 1 */}
          <div className="grid grid-cols-[1fr_1.05fr] items-center gap-x-16 max-lg:flex max-lg:flex-col max-lg:items-stretch max-lg:gap-y-10">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Clone any app"
                title={
                  <>
                    Two accounts. <span className="text-gradient">Zero logouts.</span>
                  </>
                }
                text="Social, games, work, shopping and more. Pick an app, choose how many copies you need and Duplix makes them in one go."
              />
              <TextLink href="#how-it-works">See how it works</TextLink>
              <div className="mt-12 grid grid-cols-2 gap-5 max-sm:mt-8 max-sm:gap-3">
                {[
                  { value: "12×", text: "Copies of one app, made in a single go." },
                  { value: "1 tap", text: "To jump between your accounts." },
                ].map((s, i) => (
                  <Reveal
                    key={s.value}
                    variant="slide"
                    delay={(i + 1) * 100}
                    className="rounded-tile bg-card p-5 shadow-card ring-1 ring-line max-sm:p-4"
                  >
                    <div className="text-gradient font-heading text-[40px] leading-none font-bold tracking-[-0.03em] max-sm:text-[30px]">
                      {s.value}
                    </div>
                    <p className="mt-2 text-[14px] leading-[1.5]">{s.text}</p>
                  </Reveal>
                ))}
              </div>
            </div>
            <ShowcasePanel
              src="/app/home-4.png"
              alt="Clone TikTok sheet with icon, app name and app lock options"
            />
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-[1.05fr_1fr] items-center gap-x-16 max-lg:flex max-lg:flex-col-reverse max-lg:items-stretch max-lg:gap-y-10">
            <ShowcasePanel
              tone="sky"
              src="/app/settings-9.png"
              alt="TikTok clone sheet showing storage used by app, data and cache, with edit name and force stop"
            />
            <div>
              <SectionHeading
                align="left"
                eyebrow="Private & separate"
                title={
                  <>
                    Each clone, <span className="text-gradient">its own space.</span>
                  </>
                }
                text="Every clone keeps its own data, separate from your main apps. Use different accounts side by side without signing in and out."
              />
              <TextLink href="#privacy">How we keep it private</TextLink>
              <div className="my-8 h-px w-full bg-[linear-gradient(90deg,#0e0f1a00,#0e0f1a26_15%,#0e0f1a26_85%,#0e0f1a00)]" />
              <div className="flex flex-col gap-5">
                {points.map((pt, i) => (
                  <Reveal key={pt.title} variant="slide" delay={(i + 1) * 100} className="flex gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand text-white shadow-glow">
                      <pt.icon className="size-[18px]" />
                    </span>
                    <p className="text-[15px] leading-[1.55]">
                      <span className="font-semibold text-ink">{pt.title} </span>
                      {pt.text}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Feature grid */}
        <div className="pt-[140px] max-lg:pt-24">
          <Reveal>
            <SectionHeading
              eyebrow="Why Duplix"
              title={
                <>
                  Built for people with{" "}
                  <span className="text-gradient">more than one account</span>
                </>
              }
              text="Work and personal. A shop and a profile. Two game saves. Duplix gives each account a separate space on the same phone."
            />
          </Reveal>
          <div className="mt-14 grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1 max-sm:gap-3">
            {grid.map((f, i) => (
              <Reveal key={f.title} variant="slide" delay={(i % 4) * 80}>
                <div className="group h-full rounded-tile bg-card p-6 ring-1 ring-line transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-float">
                  <span className="grid size-11 place-items-center rounded-xl bg-lavender-soft text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                    <f.icon className="size-5" />
                  </span>
                  <h3 className="mt-5 flex items-center gap-2 text-[17px] tracking-[-0.01em]">
                    {f.title}
                    {f.premium && (
                      <span className="rounded-full bg-premium-soft px-2 py-0.5 font-body text-[11px] font-bold tracking-normal text-premium">
                        Premium
                      </span>
                    )}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6]">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
