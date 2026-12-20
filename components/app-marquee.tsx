import { AppTile, apps, type AppName } from "./ui";

const names = Object.keys(apps) as AppName[];

/** Endless strip of app chips; pauses on hover. */
export function AppMarquee() {
  return (
    <section className="relative z-[2] -mt-[120px] pb-6 max-sm:-mt-[110px]">
      <p className="mb-6 text-center text-[15px] font-medium text-muted">
        Keep a second account in the apps you use every day
      </p>
      <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex w-max">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 animate-[marquee_45s_linear_infinite] gap-3 pr-3 group-hover:[animation-play-state:paused] motion-reduce:animate-none"
            >
              {names.map((n) => (
                <li
                  key={n}
                  className="flex items-center gap-2.5 rounded-full bg-card py-1.5 pr-4 pl-1.5 text-[14px] font-semibold text-ink ring-1 ring-line"
                >
                  <AppTile name={n} className="size-8 rounded-full text-[11px]" />
                  {n}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
