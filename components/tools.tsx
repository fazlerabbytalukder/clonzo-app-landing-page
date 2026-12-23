import { mailto, site } from "@/lib/site";
import { Reveal } from "./reveal";
import {
  ChatIcon,
  GlobeIcon,
  MailIcon,
  MoonIcon,
  Phone,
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

/** Every language the app ships in, each written in its own script. */
const languages: { code: string; name: string; color: string; rtl?: boolean }[] = [
  { code: "en", name: "English", color: "#4f45ea" },
  { code: "hi", name: "हिन्दी", color: "#ea580c" },
  { code: "bn", name: "বাংলা", color: "#dc2626" },
  { code: "id", name: "Bahasa Indonesia", color: "#b91c1c" },
  { code: "ar", name: "العربية", color: "#16a34a", rtl: true },
  { code: "es", name: "Español", color: "#ca8a04" },
  { code: "pt", name: "Português", color: "#15803d" },
  { code: "ru", name: "Русский", color: "#2563eb" },
  { code: "tr", name: "Türkçe", color: "#db2777" },
  { code: "vi", name: "Tiếng Việt", color: "#c2410c" },
  { code: "zh", name: "简体中文", color: "#be123c" },
  { code: "ur", name: "اردو", color: "#0d9488", rtl: true },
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
                text="See how much space Clonzo uses, with a breakdown for every app."
              />
              <div className="relative mt-8 -mb-40 flex justify-center max-lg:-mb-56 max-sm:-mb-32">
                <Phone
                  src="/app/phone-storage.webp"
                  alt="Clonzo phone storage screen showing the space used, with a list of apps"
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
                text="Use Clonzo in any of 12 languages."
              />
              <div className="mt-6 flex flex-wrap gap-2">
                {languages.map((l) => (
                  <span
                    key={l.code}
                    className="flex items-center gap-1.5 rounded-full bg-canvas py-1 pr-3 pl-1 text-[13px] font-medium text-ink"
                  >
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: l.color }}
                      className="grid size-6 place-items-center rounded-full text-[10px] font-bold text-white uppercase"
                    >
                      {l.code}
                    </span>
                    <span lang={l.code} dir={l.rtl ? "rtl" : undefined}>
                      {l.name}
                    </span>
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
                text="Switch to dark mode for late evenings."
              />
              <div className="relative mt-6 -mb-28 flex justify-center gap-3">
                <img
                  src="/app/home-groups.webp"
                  alt="Clonzo home screen in light mode"
                  width={1080}
                  height={2400}
                  loading="lazy"
                  className="w-[130px] rounded-[18px] ring-4 ring-white/10"
                />
                <img
                  src="/app/home-groups-dark.webp"
                  alt="Clonzo home screen in dark mode"
                  width={1080}
                  height={2400}
                  loading="lazy"
                  className="mt-6 w-[130px] rounded-[18px] ring-4 ring-white/10 transition-transform duration-500 group-hover:-translate-y-3"
                />
              </div>
            </div>
          </Reveal>

          {/* Contact */}
          <Reveal className="col-span-2 max-sm:col-span-1">
            <div id="contact" className={`${card} scroll-mt-24 bg-card p-8 max-sm:p-6`}>
              <div className="flex items-center justify-between gap-6 max-md:flex-col max-md:items-start">
                <div className="relative z-[1]">
                  <span className="grid size-10 place-items-center rounded-xl bg-lavender-soft text-primary">
                    <ChatIcon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-[20px] tracking-[-0.01em]">Questions? Write to us.</h3>
                  <p className="mt-2 max-w-[360px] text-[14.5px] leading-[1.6]">
                    Send an email and tell us what happened.
                  </p>
                </div>
                <a
                  href={mailto}
                  className="flex max-w-full shrink-0 items-center gap-3 rounded-tile bg-canvas py-3 pr-5 pl-3 transition-colors duration-300 hover:bg-lavender-soft"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand text-white">
                    <MailIcon className="size-[18px]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[12.5px] text-muted">Email support</span>
                    <span className="block text-[15px] font-semibold break-all text-ink">
                      {site.supportEmail}
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
