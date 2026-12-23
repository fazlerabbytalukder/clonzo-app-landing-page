import { mailto, navLinks, site } from "@/lib/site";
import { Logo, PlayButton } from "./ui";

const columns = [
  { title: "Product", links: navLinks },
  {
    title: "Support",
    links: [
      { href: mailto, label: "Contact us" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: site.privacyUrl, label: "Privacy Policy" },
      { href: site.termsUrl, label: "Terms and Conditions" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-[140px] border-t border-line bg-card max-lg:mt-24">
      <div className="mx-auto max-w-[1200px] px-7 pt-16 pb-10 max-sm:px-4 xl:max-w-[1280px]">
        <div className="grid grid-cols-[1.4fr_repeat(3,1fr)] gap-10 max-lg:grid-cols-3 max-sm:grid-cols-2">
          <div className="flex flex-col items-start gap-5 max-lg:col-span-3 max-sm:col-span-2">
            <a href="#top" aria-label={`${site.name} home`}>
              <Logo />
            </a>
            <p className="max-w-[300px] text-[15px] leading-[1.6]">
              {site.tagline} Clone your apps and keep each account separate.
            </p>
            <PlayButton />
          </div>

          {columns.map((c) => (
            <div key={c.title}>
              <h2 className="font-body text-[13px] font-semibold tracking-[0.06em] text-muted uppercase">
                {c.title}
              </h2>
              <ul className="mt-2.5 flex flex-col">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                      className="inline-block py-1.5 text-[15px] font-medium text-ink transition-colors hover:text-primary"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-[13px] text-muted">
          <span>
            © 2026 {site.name} by {site.publisher}. All rights reserved.
          </span>
          <span className="max-w-[560px]">
            App names and logos belong to their respective owners. {site.name} is not affiliated
            with or endorsed by them.
          </span>
        </div>
      </div>
    </footer>
  );
}
