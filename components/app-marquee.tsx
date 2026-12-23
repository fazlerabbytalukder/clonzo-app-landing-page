import { Reveal } from "./reveal";
import { Eyebrow } from "./ui";

/** The only apps we have tested and may show. */
const apps = ["whatsapp", "instagram", "facebook", "telegram"];

const label: Record<string, string> = {
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  facebook: "Facebook",
  telegram: "Telegram",
};

/**
 * One rotating ring of app logos. Each logo counter-rotates so it stays
 * upright. With `copy`, each logo carries a small "2" badge: the clone.
 */
function Ring({
  radius,
  iconClass,
  duration,
  offset = 0,
  reverse = false,
  copy = false,
}: {
  radius: string;
  iconClass: string;
  duration: number;
  offset?: number;
  reverse?: boolean;
  copy?: boolean;
}) {
  const spin = `spin ${duration}s linear infinite${reverse ? " reverse" : ""}`;
  const counter = `spin ${duration}s linear infinite${reverse ? "" : " reverse"}`;
  return (
    <div className={`absolute inset-0 ${radius}`}>
      <div className="absolute top-1/2 left-1/2 size-[calc(var(--r)*2)] -translate-1/2 rounded-full border border-dashed border-primary/25" />
      <div
        className="absolute inset-0 group-hover:[animation-play-state:paused] motion-reduce:animate-none"
        style={{ animation: spin }}
      >
        {apps.map((app, i) => {
          const angle = (360 / apps.length) * i + offset;
          return (
            <div
              key={app}
              className="absolute top-1/2 left-1/2"
              style={{
                transform: `rotate(${angle}deg) translateX(var(--r)) rotate(${-angle}deg)`,
              }}
            >
              <div className="-translate-1/2" style={{ animation: counter }}>
                <div className="relative">
                  <img
                    src={`/apps/${app}.svg`}
                    alt={copy ? `${label[app]} clone` : label[app]}
                    title={copy ? `${label[app]} clone` : label[app]}
                    width={64}
                    height={64}
                    loading="lazy"
                    className={`block rounded-full bg-white p-1 shadow-[0_14px_30px_-12px_#2e159066,0_2px_6px_-2px_#0e0f1a1f] transition-transform duration-300 hover:scale-110 ${iconClass}`}
                  />
                  {copy && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-[0.6cqw] -right-[0.6cqw] grid size-[max(3.6cqw,16px)] place-items-center rounded-full bg-primary font-heading text-[max(1.9cqw,9px)] font-bold text-white ring-2 ring-white"
                    >
                      2
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const stats = [
  { value: "Free", label: "No ads from Clonzo, nothing to buy" },
  { value: "12", label: "Languages" },
  { value: "0", label: "Extra phones needed" },
];

/** "Works with your apps": heading beside an orbit of the apps and their clones. */
export function AppMarquee() {
  return (
    <section className="relative z-[2] -mt-[120px] max-sm:-mt-[110px]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-[0.9fr_1.1fr] items-center gap-10 px-7 max-lg:grid-cols-1 max-lg:gap-6 max-sm:px-4 xl:max-w-[1280px]">
        <Reveal>
          <div className="flex flex-col items-start gap-5 max-lg:items-center max-lg:text-center">
            <Eyebrow>Works with your apps</Eyebrow>
            <h2 className="max-w-[520px] text-[42px] leading-[1.15] max-lg:text-[34px] max-md:text-[28px]">
              Clone the apps you <span className="text-gradient">already use</span>
            </h2>
            <p className="max-w-[460px] text-[16px] leading-[1.65]">
              Clonzo copies apps already installed on your phone. We have opened clones of
              WhatsApp, Facebook, Instagram and Telegram in our tests. Some protected apps refuse
              to run as a copy.
            </p>
            <div className="mt-2 grid w-full max-w-[480px] grid-cols-3 gap-3">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-tile bg-card p-4 text-left ring-1 ring-line max-sm:p-3"
                >
                  <div className="text-gradient font-heading text-[26px] leading-none font-bold max-sm:text-[20px]">
                    {s.value}
                  </div>
                  <div className="mt-2 text-[12.5px] leading-[1.4] text-muted max-sm:text-[11.5px]">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="group @container relative mx-auto aspect-square w-full max-w-[600px]">
            <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(closest-side,#8b7cf866,#c4b5fd33_60%,transparent)]" />

            {/* outer ring: the clones, each marked "2" */}
            <Ring
              radius="[--r:40cqw]"
              iconClass="size-[max(10cqw,34px)]"
              duration={70}
              offset={45}
              reverse
              copy
            />
            {/* inner ring: the original apps */}
            <Ring radius="[--r:24cqw]" iconClass="size-[max(12cqw,40px)]" duration={45} />

            <div className="absolute top-1/2 left-1/2 -translate-1/2">
              <span className="absolute inset-0 animate-ping rounded-[5cqw] bg-primary/25 [animation-duration:2.6s] motion-reduce:hidden" />
              <img
                src="/app/app-icon.png"
                alt="Clonzo"
                width={512}
                height={512}
                className="relative size-[20cqw] rounded-[5cqw] shadow-[0_30px_60px_-20px_#4428e8a6]"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
