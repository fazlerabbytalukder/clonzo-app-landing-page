import { Reveal } from "./reveal";
import { Eyebrow } from "./ui";

const inner = ["whatsapp", "instagram", "facebook", "tiktok", "telegram", "messenger"];
const outer = [
  "snapchat",
  "youtube",
  "x",
  "discord",
  "spotify",
  "reddit",
  "pinterest",
  "threads",
  "twitch",
];

const label: Record<string, string> = {
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  facebook: "Facebook",
  tiktok: "TikTok",
  telegram: "Telegram",
  messenger: "Messenger",
  snapchat: "Snapchat",
  youtube: "YouTube",
  x: "X",
  discord: "Discord",
  spotify: "Spotify",
  reddit: "Reddit",
  pinterest: "Pinterest",
  threads: "Threads",
  twitch: "Twitch",
};

/** One rotating ring of app logos. Each logo counter-rotates so it stays upright. */
function Ring({
  apps,
  radius,
  iconClass,
  duration,
  reverse = false,
}: {
  apps: string[];
  radius: string;
  iconClass: string;
  duration: number;
  reverse?: boolean;
}) {
  const spin = `spin ${duration}s linear infinite${reverse ? " reverse" : ""}`;
  const counter = `spin ${duration}s linear infinite${reverse ? "" : " reverse"}`;
  return (
    <div className={`absolute inset-0 ${radius}`}>
      {/* the ring line */}
      <div className="absolute top-1/2 left-1/2 size-[calc(var(--r)*2)] -translate-1/2 rounded-full border border-dashed border-primary/25" />
      <div
        className="absolute inset-0 group-hover:[animation-play-state:paused] motion-reduce:animate-none"
        style={{ animation: spin }}
      >
        {apps.map((app, i) => {
          const angle = (360 / apps.length) * i;
          return (
            <div
              key={app}
              className="absolute top-1/2 left-1/2"
              style={{
                transform: `rotate(${angle}deg) translateX(var(--r)) rotate(${-angle}deg)`,
              }}
            >
              <div
                className="-translate-1/2"
                style={{ animation: counter }}
              >
                <img
                  src={`/apps/${app}.svg`}
                  alt={label[app]}
                  title={label[app]}
                  width={64}
                  height={64}
                  loading="lazy"
                  className={`block rounded-full bg-white p-1 shadow-[0_14px_30px_-12px_#2e159066,0_2px_6px_-2px_#0e0f1a1f] transition-transform duration-300 hover:scale-110 ${iconClass}`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const stats = [
  { value: "15+", label: "Popular apps supported" },
  { value: "1 tap", label: "To switch accounts" },
  { value: "0", label: "Extra phones needed" },
];

/** "Works with your apps": heading beside an orbit of real app logos. */
export function AppMarquee() {
  return (
    <section className="relative z-[2] -mt-[120px] max-sm:-mt-[110px]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-[0.9fr_1.1fr] items-center gap-10 px-7 max-lg:grid-cols-1 max-lg:gap-6 max-sm:px-4 xl:max-w-[1280px]">
        <Reveal>
          <div className="flex flex-col items-start gap-5 max-lg:items-center max-lg:text-center">
            <Eyebrow>Works with your apps</Eyebrow>
            <h2 className="max-w-[520px] text-[42px] leading-[1.15] max-lg:text-[34px] max-md:text-[28px]">
              Clone the apps you <span className="text-gradient">already love</span>
            </h2>
            <p className="max-w-[440px] text-[16px] leading-[1.65]">
              Messaging, social, video and gaming apps all work with Duplix. Make a copy, sign in
              to your other account and keep both running side by side.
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
          <div className="group relative mx-auto aspect-square w-full max-w-[600px] max-sm:max-w-[360px]">
            {/* soft glow */}
            <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(closest-side,#8b7cf866,#c4b5fd33_60%,transparent)]" />

            <Ring
              apps={outer}
              radius="[--r:250px] max-sm:[--r:150px]"
              iconClass="size-14 max-sm:size-9"
              duration={70}
              reverse
            />
            <Ring
              apps={inner}
              radius="[--r:150px] max-sm:[--r:90px]"
              iconClass="size-16 max-sm:size-11"
              duration={45}
            />

            {/* centre: the Duplix icon with pulsing rings */}
            <div className="absolute top-1/2 left-1/2 -translate-1/2">
              <span className="absolute inset-0 animate-ping rounded-[30px] bg-primary/25 [animation-duration:2.6s] max-sm:rounded-[20px]" />
              <img
                src="/app/app-icon.png"
                alt="Duplix"
                width={512}
                height={512}
                className="relative size-[120px] rounded-[30px] shadow-[0_30px_60px_-20px_#4428e8a6] max-sm:size-[76px] max-sm:rounded-[20px]"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
