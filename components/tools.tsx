import { site } from "@/lib/site";
import { Reveal } from "./reveal";
import {
  ChatIcon,
  ClockIcon,
  GlobeIcon,
  MailIcon,
  MoonIcon,
  Phone,
  PhoneIcon,
  SectionHeading,
  StorageIcon,
} from "./ui";

const card =
  "group relative h-full overflow-hidden rounded-sheet ring-1 ring-line transition-[transform,box-shadow] duration-400 ease-bounce hover:-translate-y-1 hover:shadow-float";

function CardText({ icon: I, title, text }: { icon: typeof GlobeIcon; title: string; text: string }) {
  return (
    <div className="relative z-[1]">
      <span className="grid size-10 place-items-center rounded-xl bg-lavender-soft text-primary">
        <I className="size-5" />
      </span>
      <h3 className="mt-4 text-[20px] tracking-[-0.01em]">{title}</h3>
      <p className="mt-2 max-w-[360px] text-[14.5px] leading-[1.6]">{text}</p>
    </div>
  );
}

const languages = [
  ["EN", "English", "#4f45ea"],
  ["AR", "العربية", "#16a34a"],
  ["BN", "বাংলা", "#dc2626"],
  ["HI", "हिन्दी", "#ea580c"],
  ["UR", "اردو", "#0d9488"],
  ["FR", "Français", "#e11d48"],
  ["TR", "Türkçe", "#db2777"],
  ["IT", "Italiano", "#65a30d"],
  ["KO", "한국어", "#9333ea"],
] as const;

const contacts = [
  { icon: PhoneIcon, title: "Give us a call", text: "Mon–Sat, 10:00–18:30", tint: "bg-[#e0edff] text-[#2563eb]" },
  { icon: MailIcon, title: "Send an email", text: "We reply Mon–Sat", tint: "bg-[#f3e8ff] text-[#9333ea]" },
  { icon: ChatIcon, title: "WhatsApp", text: "Chat with the support team", tint: "bg-[#dcfce7] text-[#16a34a]" },
  { icon: ChatIcon, title: "Telegram", text: "Updates and community", tint: "bg-[#e0f2fe] text-[#0284c7]" },
];

export function Tools() {
  return (
    <section id="tools" className="scroll-mt-20 pt-[140px] max-lg:pt-24">
      <div className="mx-auto max-w-[1200px] px-7 max-sm:px-4 xl:max-w-[1280px]">
        <Reveal>
          <SectionHeading
            eyebrow="Everyday tools"
            title={
              <>
                Two accounts, <span className="text-gradient">no hassle</span>
              </>
            }
            text="The small things that make living with clones easy, from tidy storage to a theme that suits you."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1 max-sm:gap-3">
          {/* Storage: tall */}
          <Reveal className="row-span-2 max-lg:col-span-2 max-sm:col-span-1">
            <div className={`${card} flex flex-col bg-card p-8 max-sm:p-6`}>
              <CardText
                icon={StorageIcon}
                title="Storage at a glance"
                text="See how much space Duplix uses, split into cloned apps, app data and cache, with a breakdown for every app."
              />
              <div className="relative mt-8 -mb-40 flex justify-center max-lg:-mb-56 max-sm:-mb-32">
                <Phone
                  src="/app/settings-8.png"
                  alt="Storage screen: 7.8 GB used by Duplix, split by cloned apps, app data and cache"
                  className="w-[260px] transition-transform duration-500 group-hover:-translate-y-3 max-sm:w-[220px]"
                />
              </div>
            </div>
          </Reveal>

          {/* Languages */}
          <Reveal>
            <div className={`${card} bg-card p-8 max-sm:p-6`}>
              <CardText
                icon={GlobeIcon}
                title="Speaks your language"
                text="Use Duplix in the language you're most comfortable with."
              />
              <div className="mt-6 flex flex-wrap gap-2">
                {languages.map(([code, name, color]) => (
                  <span
                    key={code}
                    className="flex items-center gap-1.5 rounded-full bg-canvas py-1 pr-3 pl-1 text-[13px] font-medium text-ink"
                  >
                    <span
                      style={{ backgroundColor: color }}
                      className="grid size-6 place-items-center rounded-full text-[10px] font-bold text-white"
                    >
                      {code}
                    </span>
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Dark mode */}
          <Reveal>
            <div className={`${card} bg-[#0f0c29] p-8 ring-white/10 max-sm:p-6 [&_h3]:text-white [&_p]:text-white/65`}>
              <div className="pointer-events-none absolute -right-20 -bottom-24 size-72 rounded-full bg-primary/60 blur-[80px]" />
              <CardText
                icon={MoonIcon}
                title="Light or dark"
                text="Switch to dark mode for late-night scrolling. Duplix looks just as good either way."
              />
              <div className="relative mt-6 -mb-28 flex justify-center gap-3">
                <img
                  src="/app/home.png"
                  alt=""
                  width={390}
                  height={844}
                  loading="lazy"
                  className="w-[130px] rounded-[18px] ring-4 ring-white/10"
                />
                <img
                  src="/app/home-dark.png"
                  alt=""
                  width={390}
                  height={844}
                  loading="lazy"
                  className="mt-6 w-[130px] rounded-[18px] ring-4 ring-white/10 transition-transform duration-500 group-hover:-translate-y-3"
                />
              </div>
            </div>
          </Reveal>

          {/* Contact */}
          <Reveal className="col-span-2 max-sm:col-span-1">
            <div id="contact" className={`${card} scroll-mt-24 bg-card p-8 max-sm:p-6`}>
              <div className="flex items-start justify-between gap-6 max-md:flex-col">
                <div className="relative z-[1]">
                  <span className="grid size-10 place-items-center rounded-xl bg-lavender-soft text-primary">
                    <ChatIcon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-[20px] tracking-[-0.01em]">Real people, ready to help</h3>
                  <p className="mt-2 max-w-[360px] text-[14.5px] leading-[1.6]">
                    Call, email or chat with the Duplix team, right from Settings.
                  </p>
                </div>
                <span className="flex shrink-0 items-center gap-2 rounded-full bg-lavender-soft px-3.5 py-2 text-[13px] font-semibold text-primary">
                  <ClockIcon className="size-4" />
                  Most replies within 2 hours
                </span>
              </div>
              <div className="mt-6 grid grid-cols-4 gap-3 max-md:grid-cols-2">
                {contacts.map((c) => (
                  <a
                    key={c.title}
                    href={site.supportUrl}
                    className="flex flex-col gap-3 rounded-tile bg-canvas p-4 transition-colors duration-300 hover:bg-lavender-soft"
                  >
                    <span className={`grid size-9 place-items-center rounded-xl ${c.tint}`}>
                      <c.icon className="size-[18px]" />
                    </span>
                    <span>
                      <span className="block text-[14px] font-semibold text-ink">{c.title}</span>
                      <span className="block text-[12.5px] text-muted">{c.text}</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
