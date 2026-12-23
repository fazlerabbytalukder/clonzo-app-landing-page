"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { navLinks, site } from "@/lib/site";
import { ClockIcon, Logo, PlayIcon } from "./ui";

/** The header download button: "Coming soon" until the Play listing is live. */
function GetApp({ className }: { className: string }) {
  if (!site.playStoreLive) {
    return (
      <span
        aria-disabled="true"
        className={`${className} cursor-not-allowed bg-lavender-soft text-primary-strong ring-1 ring-primary/30 ring-inset`}
      >
        <ClockIcon className="size-4" />
        Coming soon
      </span>
    );
  }
  return (
    <a
      href={site.playStoreUrl}
      target="_blank"
      rel="noopener"
      className={`${className} bg-brand text-white transition-opacity duration-300 hover:opacity-90`}
    >
      <PlayIcon className="size-3.5" />
      Get the app
    </a>
  );
}

/** Smooth scrolling, unless the visitor asked for reduced motion. */
const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

/** Smooth-scroll to in-page anchors. */
export function scrollToHash(e: MouseEvent<HTMLAnchorElement>, onDone?: () => void) {
  const href = e.currentTarget.getAttribute("href");
  if (!href?.startsWith("#") || href.length < 2) return;
  const target = document.getElementById(href.slice(1));
  if (!target) return;
  e.preventDefault();
  onDone?.();
  window.scrollTo({
    top: target.getBoundingClientRect().top + window.scrollY - 72,
    behavior: scrollBehavior(),
  });
  history.replaceState(null, "", href);
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);

  // Highlight the link whose section crosses the middle of the viewport.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const mid = window.innerHeight / 2;
      let active: string | null = null;
      for (const { href } of navLinks) {
        const el = document.getElementById(href.slice(1));
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom >= mid) active = href;
      }
      setCurrent(active);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 992px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-[1000] flex h-[76px] items-center px-4 max-sm:h-[68px] max-sm:px-3">
      <div
        className="relative mx-auto flex h-[60px] w-full max-w-[1180px] items-center justify-between rounded-[10px] border border-line bg-white/95 pr-2 pl-4 backdrop-blur-xl"
      >
        <a
          href="#top"
          className="flex items-center"
          aria-label={`${site.name} home`}
          onClick={(e) => {
            e.preventDefault();
            close();
            window.scrollTo({ top: 0, behavior: scrollBehavior() });
          }}
        >
          <Logo />
        </a>

        <nav aria-label="Main" className="flex items-center gap-8 max-lg:hidden">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => scrollToHash(e)}
              className={`py-2 text-[15px] font-medium transition-colors duration-300 ${
                current === href ? "text-primary" : "text-ink/75 hover:text-ink"
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <GetApp className="inline-flex h-11 items-center gap-2 rounded-[8px] px-5 text-[15px] font-semibold max-sm:hidden" />
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className={`hidden size-10 place-items-center rounded-[8px] transition-colors duration-300 max-lg:grid ${
              open ? "bg-primary text-white" : "bg-ink/5 text-ink"
            }`}
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 h-0.5 w-4 rounded-full bg-current transition-transform duration-300 ${open ? "top-[5px] rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute top-[5px] left-0 h-0.5 w-4 rounded-full bg-current transition-opacity duration-300 ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`absolute left-0 h-0.5 w-4 rounded-full bg-current transition-transform duration-300 ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`}
              />
            </span>
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`absolute inset-x-0 top-[calc(100%+8px)] hidden transition-[grid-template-rows,opacity] duration-300 max-lg:grid ${
            open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="flex flex-col gap-1 rounded-[10px] border border-line bg-white p-3">
              {navLinks.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  onClick={(e) => scrollToHash(e, close)}
                  className={`rounded-[8px] px-4 py-3 text-[15px] font-semibold ${
                    current === href ? "bg-lavender-soft text-primary" : "text-ink"
                  }`}
                >
                  {label}
                </a>
              ))}
              <GetApp className="mt-1 flex h-12 items-center justify-center gap-2 rounded-[8px] text-[15px] font-semibold" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
