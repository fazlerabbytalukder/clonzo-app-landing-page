"use client";

import { useEffect, useRef, type RefObject } from "react";
import {
  ArrowRight,
  CopyIcon,
  FingerprintIcon,
  LayersIcon,
  Phone,
  ShortcutIcon,
  PlayButton,
  staticButtonStyles,
} from "./ui";

type Track = [keyframe: number, value: number][];

/** Linear interpolation across keyframes (0-100), held flat outside the range. */
function at(track: Track, p: number) {
  if (p <= track[0][0]) return track[0][1];
  for (let i = 1; i < track.length; i++) {
    const [k1, v1] = track[i];
    if (p <= k1) {
      const [k0, v0] = track[i - 1];
      return v0 + ((v1 - v0) * (p - k0)) / (k1 - k0);
    }
  }
  return track[track.length - 1][1];
}

/** A floating card that flies out between two keyframes while scrolling. */
function cardStyle(p: number, from: number, to: number, x: number, y: number, rot: number) {
  const t = at([[from, 0], [to, 1]], p);
  const s = 1 - 0.1 * t;
  return {
    transform: `translate3d(${x * t}%, ${y * t}%, 0) scale3d(${s}, ${s}, 1) rotateY(${rot * t}deg)`,
    opacity: String(1 - t),
  };
}

/** Floating card shell: positioned outside, scaled down on small screens inside. */
type FloatingIcon = { app: string; size: number; x: number; y: number; rot: number; delay?: number };

/** A group of real app icons that drift gently and fly out together while scrolling. */
function IconCluster({
  cardRef,
  className,
  icons,
}: {
  cardRef: RefObject<HTMLDivElement | null>;
  className: string;
  icons: FloatingIcon[];
}) {
  return (
    <div ref={cardRef} aria-hidden="true" className={`absolute ${className}`}>
      <div className="relative size-full max-lg:[zoom:0.7] max-md:[zoom:0.5]">
        {icons.map((i) => (
          <span
            key={i.app}
            style={{ left: i.x, top: i.y, rotate: `${i.rot}deg` }}
            className="absolute"
          >
            <span
              style={{ animationDelay: `${i.delay ?? 0}s` }}
              className="block animate-float rounded-full bg-white p-1.5 shadow-[0_18px_40px_-14px_#2e159066,0_2px_6px_-2px_#0e0f1a1f]"
            >
              <img
                src={`/apps/${i.app}.svg`}
                alt=""
                width={i.size}
                height={i.size}
                className="block"
                style={{ width: i.size, height: i.size }}
              />
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** Feature callouts that slide in beside the phone once the app icons have flown away. */
const callouts = [
  {
    side: "left",
    icon: CopyIcon,
    title: "Clone in seconds",
    text: "Pick an app and get a fresh copy",
    pos: "top-[110px] right-[calc(100%-8px)] max-lg:right-[calc(100%-50px)] max-md:right-auto max-md:left-0 max-md:top-[40px]",
  },
  {
    side: "right",
    icon: LayersIcon,
    title: "Data kept apart",
    text: "Each copy has its own space",
    pos: "top-[220px] left-[calc(100%-8px)] max-lg:left-[calc(100%-50px)] max-md:left-auto max-md:right-0 max-md:top-[140px]",
  },
  {
    side: "left",
    icon: FingerprintIcon,
    title: "Locked to you",
    text: "PIN or fingerprint to open",
    pos: "top-[360px] right-[calc(100%-8px)] max-lg:right-[calc(100%-50px)] max-md:right-auto max-md:left-0 max-md:top-[250px]",
  },
  {
    side: "right",
    icon: ShortcutIcon,
    title: "Switch in a tap",
    text: "Jump between accounts instantly",
    pos: "top-[470px] left-[calc(100%-8px)] max-lg:left-[calc(100%-50px)] max-md:left-auto max-md:right-0 max-md:top-[350px]",
  },
] as const;

export function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const appHolderRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const card02Ref = useRef<HTMLDivElement>(null);
  const card03Ref = useRef<HTMLDivElement>(null);
  const card04Ref = useRef<HTMLDivElement>(null);
  const extraRef = useRef<HTMLDivElement>(null);
  const calloutRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Scroll-driven hero: progress runs 0-100 as the section scrolls past.
  useEffect(() => {
    let frame = 0;
    let smooth = -1;

    const apply = (p: number) => {
      const tiny = window.innerWidth < 480;

      if (bgRef.current) {
        const s = at([[0, 1], [100, 0.8]], p);
        bgRef.current.style.transform = `translate3d(0, ${at([[0, 0], [100, -10]], p)}%, 0) scale3d(${s}, ${s}, 1)`;
      }
      if (appHolderRef.current) {
        appHolderRef.current.style.transform = `translate3d(0, ${at([[0, 0], [20, 5]], p)}%, 0)`;
      }
      if (appRef.current) {
        const s = at([[0, 1], [20, 0.8]], p);
        appRef.current.style.transform = `translate3d(0, ${at([[0, 0], [20, -110]], p)}px, 0) scale3d(${s}, ${s}, 1)`;
      }
      const cards: [RefObject<HTMLDivElement | null>, ReturnType<typeof cardStyle>][] = [
        [card03Ref, cardStyle(p, 20, 25, 10, 5, 40)],
        [card02Ref, cardStyle(p, 25, 30, -20, 0, -20)],
        [card04Ref, cardStyle(p, 30, 36, 10, 5, 40)],
      ];
      for (const [ref, st] of cards) {
        if (!ref.current) continue;
        ref.current.style.transform = st.transform;
        ref.current.style.opacity = st.opacity;
        ref.current.style.visibility = st.opacity === "0" ? "hidden" : "visible";
      }
      calloutRefs.current.forEach((el, i) => {
        if (!el) return;
        const start = 26 + i * 2.5;
        const inT = at([[start, 0], [start + 4, 1]], p);
        const outT = at([[38, 0], [41, 1]], p);
        const o = inT * (1 - outT);
        const dir = callouts[i].side === "left" ? 1 : -1;
        el.style.opacity = String(o);
        el.style.visibility = o === 0 ? "hidden" : "visible";
        el.style.transform = `translate3d(${dir * (1 - inT) * 60}px, ${-outT * 30}px, 0) scale3d(${0.9 + 0.1 * inT}, ${0.9 + 0.1 * inT}, 1)`;
      });
      if (phoneRef.current) {
        const s = at([[40, 1], [48, 1.5]], p);
        const y = at([[40, 0], [48, tiny ? -420 : -600]], p);
        phoneRef.current.style.transform = `translate3d(0, ${y}px, 0) scale3d(${s}, ${s}, 1)`;
      }
      if (extraRef.current) {
        const s = at([[44, 1], [48, 1.15]], p);
        const y = at([[44, 50], [48, tiny ? 20 : -80]], p);
        const o = at([[44, 0], [48, 1]], p);
        extraRef.current.style.transform = `translate3d(0, ${y}px, 0) scale3d(${s}, ${s}, 1)`;
        extraRef.current.style.opacity = String(o);
        extraRef.current.style.pointerEvents = o > 0.5 ? "auto" : "none";
      }
    };

    const target = () => {
      const el = sectionRef.current;
      if (!el) return 0;
      const r = el.getBoundingClientRect();
      return Math.min(100, Math.max(0, (-r.top / r.height) * 100));
    };

    const tick = () => {
      const t = target();
      smooth = smooth < 0 ? t : smooth + (t - smooth) * 0.11;
      if (Math.abs(t - smooth) < 0.01) smooth = t;
      apply(smooth);
      frame = smooth === t ? 0 : requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, []);

  return (
    <div id="top" className="-mt-[76px] h-[340vh] overflow-x-clip max-md:h-[280vh] max-sm:-mt-[68px]">
      <div ref={sectionRef} className="h-full pb-20">
        <div className="mx-auto h-full px-8 pt-[108px] pb-7 max-lg:px-5 max-sm:px-3 max-sm:pt-[84px]">
          <div className="relative flex h-full flex-col items-center gap-y-[60px] max-sm:gap-y-[30px]">
            {/* Headline */}
            <div className="relative z-[1] flex flex-col items-center gap-y-5 pt-10 text-center perspective-[1500px] max-sm:px-2 max-sm:pt-8">
              <div className="animate-load-in">
                <span className="inline-flex items-center gap-2 rounded-full bg-white py-1 pr-3.5 pl-1 text-[13px] font-semibold text-ink shadow-card ring-1 ring-line">
                  <span className="rounded-full bg-brand px-2.5 py-1 text-[11px] font-bold text-white">
                    New
                  </span>
                  App cloner for Android
                </span>
              </div>
              <div className="animate-load-in [animation-delay:150ms]">
                <h1 className="max-w-[1100px] text-[60px] leading-[1.1] font-bold tracking-[-0.03em] max-lg:text-[46px] max-md:text-[36px] max-sm:text-[8.4vw]">
                  Run every account
                  <br />
                  <span className="text-gradient">from a single device.</span>
                </h1>
              </div>
              <div className="animate-load-in [animation-delay:300ms]">
                <p className="max-w-[640px] text-[17px] leading-[1.65] text-ink/75 max-md:text-[16px]">
                  Clone WhatsApp, Instagram, TikTok and more, sign in to a different
                  account in each copy, and switch between them in a single tap.
                </p>
              </div>
              <div className="flex animate-load-in flex-wrap items-center justify-center gap-3 [animation-delay:450ms] max-sm:w-full max-sm:flex-col">
                <PlayButton className={`${staticButtonStyles.primary} max-sm:w-full`} />
                <a href="#how-it-works" className={`${staticButtonStyles.secondary} max-sm:w-full`}>
                  See how it works
                  <ArrowRight className="size-4" />
                </a>
              </div>
            </div>

            {/* Sticky phone + floating cards */}
            <div
              ref={appHolderRef}
              className="sticky top-[120px] z-[1] flex w-full flex-col items-center perspective-[1500px] max-sm:top-[200px]"
            >
              <div className="flex w-full animate-load-in flex-col items-center [animation-delay:600ms]">
                <div
                  ref={appRef}
                  className="relative flex w-[440px] flex-col items-center max-sm:w-full"
                >
                  {/* Soft glow that keeps the phone company once the hero backdrop scrolls away */}
                  <div className="pointer-events-none absolute top-1/2 left-1/2 -z-0 size-[820px] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,#8b7cf84d,#c4b5fd26_55%,transparent)] max-sm:size-[480px]" />
                  <div
                    ref={phoneRef}
                    className="relative z-[1] w-[360px] transform-3d max-lg:w-[320px] max-md:w-[260px] max-sm:w-[230px]"
                  >
                    <Phone
                      src="/app/home-2.png"
                      alt="Duplix home screen showing 11 clones, recently used apps and all clones"
                      priority
                    />
                  </div>

                  <div className="absolute inset-0 z-[2] perspective-[1500px]">
                    {/* Real app icons that fly out on scroll */}
                    <IconCluster
                      cardRef={card02Ref}
                      className="top-[300px] left-[-230px] size-[220px] max-lg:top-[290px] max-lg:left-[-160px] max-md:top-[230px] max-md:left-[-20px] max-sm:top-[200px] max-sm:left-[-8px]"
                      icons={[
                        { app: "whatsapp", size: 92, x: 70, y: 30, rot: -8 },
                        { app: "messenger", size: 60, x: 0, y: 140, rot: 10, delay: -2 },
                        { app: "snapchat", size: 54, x: 150, y: 150, rot: -12, delay: -4 },
                      ]}
                    />
                    <IconCluster
                      cardRef={card03Ref}
                      className="top-[90px] right-[-250px] size-[240px] max-lg:top-[60px] max-lg:right-[-200px] max-md:top-[40px] max-md:right-[-125px] max-sm:top-[30px] max-sm:right-[-92px]"
                      icons={[
                        { app: "instagram", size: 96, x: 40, y: 60, rot: 8, delay: -1 },
                        { app: "tiktok", size: 64, x: 160, y: 10, rot: -10, delay: -3 },
                        { app: "telegram", size: 56, x: 170, y: 160, rot: 12, delay: -5 },
                      ]}
                    />
                    <IconCluster
                      cardRef={card04Ref}
                      className="right-[-210px] bottom-[110px] size-[220px] max-lg:right-[-190px] max-lg:bottom-[40px] max-md:right-[-130px] max-sm:right-[-86px] max-sm:bottom-[20px]"
                      icons={[
                        { app: "facebook", size: 88, x: 60, y: 60, rot: -6, delay: -2.5 },
                        { app: "youtube", size: 58, x: 0, y: 0, rot: 10, delay: -4.5 },
                        { app: "x", size: 52, x: 160, y: 150, rot: -10, delay: -1.5 },
                      ]}
                    />
                  </div>

                  {/* Feature callouts */}
                  <div className="pointer-events-none absolute inset-0 z-[3]">
                    {callouts.map((c, i) => (
                      <div
                        key={c.title}
                        ref={(el) => {
                          calloutRefs.current[i] = el;
                        }}
                        style={{ opacity: 0, visibility: "hidden" }}
                        className={`absolute ${c.pos}`}
                      >
                        <div
                          className={`flex items-center gap-3 ${c.side === "left" ? "flex-row" : "flex-row-reverse"} max-md:flex-row`}
                        >
                          <div className="flex w-[290px] items-center gap-3.5 rounded-[22px] bg-white p-3.5 pr-5 shadow-[0_24px_50px_-20px_#2e159059,0_2px_6px_-2px_#0e0f1a14] ring-1 ring-line max-lg:[zoom:0.75] max-md:[zoom:0.66]">
                            <span className="grid size-12 shrink-0 place-items-center rounded-[15px] bg-brand text-white">
                              <c.icon className="size-[22px]" />
                            </span>
                            <span className="min-w-0">
                              <span className="block font-heading text-[15px] font-semibold text-ink">
                                {c.title}
                              </span>
                              <span className="block text-[13px] leading-[1.45] text-muted">{c.text}</span>
                            </span>
                          </div>
                          {/* connector to the phone */}
                          <span className={`flex items-center max-lg:hidden ${c.side === "right" ? "flex-row-reverse" : ""}`}>
                            <span className="h-px w-16 bg-[repeating-linear-gradient(90deg,#4f45ea_0_4px,transparent_4px_8px)]" />
                            <span className="size-2.5 rounded-full bg-primary ring-4 ring-primary/20" />
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Revealed once the phone zooms away */}
                  <div
                    ref={extraRef}
                    style={{ opacity: 0, transform: "translate3d(0, 50px, 0)", pointerEvents: "none" }}
                    className="absolute inset-x-[-160px] bottom-0 z-[1] flex flex-col items-center gap-4 text-center max-lg:inset-x-[-120px] max-sm:inset-x-0"
                  >
                    <h3 className="text-[48px] leading-[1.12] max-lg:text-[40px] max-sm:text-[28px]">
                      Every account,
                      <br />
                      <span className="text-gradient">one tap away</span>
                    </h3>
                    <p className="max-w-[420px] text-[16px] leading-[1.6] max-sm:text-[14px]">
                      Clone an app, sign in to your other account and switch
                      between them whenever you like.
                    </p>
                    <PlayButton label="Get Duplix free" />
                  </div>
                </div>
              </div>
            </div>

            {/* Backdrop: white glow at the top, light rays, deep indigo below */}
            <div
              ref={bgRef}
              className="absolute -inset-x-8 -top-[108px] h-[calc(30%+108px)] min-h-[760px] origin-top overflow-hidden rounded-b-[48px] max-lg:-inset-x-5 max-sm:-inset-x-3 max-sm:-top-[84px] max-sm:h-[calc(30%+84px)] max-sm:rounded-b-[28px]"
            >
              <div className="absolute inset-0 animate-load-bg">
                {/* base colour: pale lavender at the top, rich indigo at the bottom */}
                <div className="absolute inset-0 bg-[linear-gradient(180deg,#dcd6ff_0%,#c3b8ff_22%,#8f7ff8_46%,#5b4bf0_70%,#4428e8_100%)] max-md:bg-[linear-gradient(180deg,#e4dfff_0%,#cfc6ff_38%,#8f7ff8_62%,#5b4bf0_82%,#4428e8_100%)]" />
                {/* light rays fanning out from above the page */}
                <div className="absolute inset-0 bg-[repeating-conic-gradient(from_90deg_at_50%_-25%,#ffffff00_0deg,#ffffffd9_2.5deg,#ffffff00_6deg,#ffffff00_11deg)] opacity-60 mix-blend-overlay blur-[10px] [mask-image:linear-gradient(180deg,#000_0%,#000_45%,transparent_80%)]" />
                {/* bright white glow behind the headline */}
                <div className="absolute -top-[190px] left-1/2 h-[880px] w-[96%] -translate-x-1/2 bg-[radial-gradient(closest-side,#ffffff_0%,#fffffff2_30%,#ffffff99_55%,#ffffff00_100%)] max-md:w-[230%]" />
                {/* side glows that deepen the edges */}
                <div className="absolute inset-0 bg-[radial-gradient(30%_50%_at_0%_45%,#4f45ea66_0%,#4f45ea00_100%),radial-gradient(30%_50%_at_100%_45%,#4f45ea66_0%,#4f45ea00_100%)]" />
              </div>
              <div className="absolute top-[58%] left-1/2 size-[1100px] -translate-x-1/2 rounded-full border-2 border-white/40 max-md:size-[700px]" />
              <div className="absolute top-[72%] left-1/2 size-[1500px] -translate-x-1/2 rounded-full border border-white/25 max-md:size-[950px]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
