import { Reveal } from "./reveal";
import { ClockIcon, FolderIcon, LockIcon, Phone, SectionHeading } from "./ui";

const blocks = [
  {
    icon: LockIcon,
    title: "Security Lock",
    text: "Set a 6-digit PIN, add your fingerprint or face if your phone supports it, then choose which clones and groups ask for it.",
    src: "/app/security-lock.webp",
    alt: "Clonzo Security Lock screen with the lock turned on and a list of clones and groups to protect",
    glow: "bg-[radial-gradient(closest-side,#8b7cf8aa,transparent)]",
  },
  {
    icon: FolderIcon,
    title: "Groups",
    text: "Sort clones into up to two groups, such as Office and Private, each with its own colour.",
    src: "/app/groups.webp",
    alt: "Clonzo groups screen showing two groups, each with its own colour",
    glow: "bg-[radial-gradient(closest-side,#7dd3fcaa,transparent)]",
  },
  {
    icon: ClockIcon,
    title: "Screen time",
    text: "See today's time for each clone and set a daily limit from 15 minutes to 3 hours.",
    src: "/app/screen-time.webp",
    alt: "Clonzo screen time screen listing today's time for each clone",
    glow: "bg-[radial-gradient(closest-side,#c4b5fdcc,transparent)]",
  },
];

/** "Stay in control": Security Lock, Groups and Screen time, each with its screen. */
export function Control() {
  return (
    <section id="control" className="scroll-mt-20 pt-[140px] max-lg:pt-24">
      <div className="mx-auto max-w-[1200px] px-7 max-sm:px-4 xl:max-w-[1280px]">
        <Reveal>
          <SectionHeading
            eyebrow="Stay in control"
            title={
              <>
                Lock it. Group it. <span className="text-gradient">Limit it.</span>
              </>
            }
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-md:grid-cols-1 max-sm:gap-3">
          {blocks.map((b, i) => (
            <Reveal
              key={b.title}
              variant="slide"
              delay={i * 100}
              className={i === 2 ? "max-lg:col-span-2 max-md:col-span-1" : undefined}
            >
              <div className="group relative flex h-full flex-col overflow-hidden rounded-sheet bg-card p-8 ring-1 ring-line max-sm:p-6">
                <span className="grid size-10 place-items-center rounded-xl bg-lavender-soft text-primary">
                  <b.icon className="size-5" />
                </span>
                <h3 className="mt-4 text-[20px] tracking-[-0.01em]">{b.title}</h3>
                <p className="mt-2 max-w-[360px] text-[14.5px] leading-[1.6]">{b.text}</p>
                <div className="relative mt-8 -mb-44 flex flex-1 items-start justify-center max-sm:-mb-36">
                  <div
                    className={`pointer-events-none absolute top-6 left-1/2 size-[340px] -translate-x-1/2 rounded-full ${b.glow}`}
                  />
                  <Phone
                    src={b.src}
                    alt={b.alt}
                    className="relative w-[240px] transition-transform duration-500 group-hover:-translate-y-3 max-sm:w-[210px]"
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
