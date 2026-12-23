import { mailto } from "@/lib/site";
import { Reveal } from "./reveal";
import { PlayButton, buttonStyles } from "./ui";

const logos = ["whatsapp", "instagram", "telegram", "facebook"];

export function Cta() {
  return (
    <section className="pt-[140px] max-lg:pt-24">
      <div className="mx-auto max-w-[1200px] px-7 max-sm:px-4 xl:max-w-[1280px]">
        <Reveal>
          <div className="relative overflow-hidden rounded-[36px] bg-brand px-10 py-20 text-center max-sm:rounded-sheet max-sm:px-5 max-sm:py-14">
            <div className="pointer-events-none absolute top-1/2 left-1/2 size-[900px] -translate-1/2 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute top-1/2 left-1/2 size-[620px] -translate-1/2 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute top-1/2 left-1/2 size-[360px] -translate-1/2 rounded-full border border-white/10" />

            {logos.map((name, i) => (
              <img
                key={name}
                src={`/apps/${name}.svg`}
                alt=""
                width={72}
                height={72}
                loading="lazy"
                className={`absolute size-[72px] animate-float rounded-full bg-white p-1 shadow-float max-lg:hidden ${
                  [
                    "top-14 left-[7%] -rotate-12",
                    "top-14 right-[7%] rotate-12 [animation-delay:-1s]",
                    "bottom-14 left-[12%] rotate-6 [animation-delay:-2s]",
                    "right-[12%] bottom-14 -rotate-6 [animation-delay:-3s]",
                  ][i]
                }`}
              />
            ))}

            <div className="relative mx-auto max-w-[620px]">
              <h2 className="text-[42px] leading-[1.15] text-white max-lg:text-[34px] max-sm:text-[26px]">
                Your second account is one tap away
              </h2>
              <p className="mx-auto mt-5 max-w-[480px] text-[17px] leading-[1.6] text-white/90 max-sm:text-[15px]">
                Clonzo is free. Pick an app, make a copy and sign in.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <PlayButton variant="light" />
                <a href={mailto} className={buttonStyles.ghostLight}>
                  Talk to support
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
