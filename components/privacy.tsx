import { site } from "@/lib/site";
import { Reveal } from "./reveal";
import {
  CalculatorIcon,
  FingerprintIcon,
  LayersIcon,
  LockIcon,
  Phone,
  SectionHeading,
} from "./ui";

const items = [
  {
    icon: LockIcon,
    title: "A private PIN.",
    text: "Lock Duplix with a PIN only you know, and change it whenever you like.",
  },
  {
    icon: FingerprintIcon,
    title: "Fingerprint unlock.",
    text: "Open Duplix with one touch on phones with a fingerprint sensor.",
  },
  {
    icon: CalculatorIcon,
    title: "Hidden in plain sight.",
    text: "Disguise Duplix as a working calculator. Type your PIN and press = to get in.",
  },
  {
    icon: LayersIcon,
    title: "Kept apart.",
    text: "Each clone's data stays in its own space, separate from your main apps and from every other clone.",
  },
];

export function Privacy() {
  return (
    <section id="privacy" className="scroll-mt-20 pt-[140px] max-lg:pt-24">
      <div className="mx-auto max-w-[1200px] px-7 max-sm:px-4 xl:max-w-[1280px]">
        <div className="relative overflow-hidden rounded-[40px] bg-[#0f0c29] px-16 py-20 max-lg:px-8 max-lg:py-14 max-sm:rounded-[28px] max-sm:px-5 max-sm:py-10">
          {/* glow */}
          <div className="pointer-events-none absolute -top-40 -left-40 size-[560px] rounded-full bg-primary/50 blur-[120px]" />
          <div className="pointer-events-none absolute -right-32 -bottom-40 size-[520px] rounded-full bg-violet/40 blur-[120px]" />

          <div className="relative grid grid-cols-[1fr_1fr] items-center gap-14 max-lg:grid-cols-1">
            <div className="[&_h2]:text-white [&_p]:text-white/70">
              <Reveal>
                <SectionHeading
                  align="left"
                  eyebrow="Private & protected"
                  title={
                    <>
                      Your clones, <span className="text-lavender">behind your lock.</span>
                    </>
                  }
                  text="App lock puts a PIN or fingerprint check in front of Duplix. Want it out of sight? Make it look like a calculator."
                />
              </Reveal>
              <div role="list" className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7 max-sm:grid-cols-1">
                {items.map((it, i) => (
                  <Reveal key={it.title} variant="slide" delay={(i + 1) * 100}>
                    <div role="listitem" className="flex flex-col gap-3">
                      <span className="grid size-10 place-items-center rounded-xl bg-white/10 text-lavender ring-1 ring-white/15">
                        <it.icon className="size-5" />
                      </span>
                      <p className="text-[14.5px] leading-[1.6]">
                        <span className="font-semibold text-white">{it.title} </span>
                        {it.text}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
              <a
                href={site.privacyUrl}
                className="mt-10 inline-block text-[14px] font-semibold text-lavender underline decoration-lavender/40 underline-offset-4 hover:decoration-lavender"
              >
                Read our privacy policy
              </a>
            </div>

            <Reveal className="relative flex justify-center py-6">
              <div className="relative">
                <Phone
                  src="/app/settings-3.png"
                  alt="App lock settings with PIN code, fingerprint and disguise as calculator"
                  className="w-[270px] -rotate-3 max-sm:w-[210px]"
                />
                <Phone
                  src="/app/settings-4.png"
                  alt="Unlock screen asking for your PIN to open Duplix"
                  className="absolute top-16 left-[58%] w-[230px] rotate-6 max-md:left-[52%] max-sm:top-10 max-sm:w-[170px]"
                />
                <div className="absolute bottom-24 -left-16 animate-float rounded-[20px] bg-white p-4 shadow-float max-md:-left-6 max-sm:bottom-12 max-sm:[zoom:0.8]">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-[#f97316] text-white">
                      <CalculatorIcon className="size-5" />
                    </span>
                    <div>
                      <div className="text-[14px] font-bold text-ink">Disguise as calculator</div>
                      <div className="text-[12px] text-muted">Type your PIN, then press =</div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
