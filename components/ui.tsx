import type { ReactNode, SVGProps } from "react";
import { site } from "@/lib/site";

/* ------------------------------------------------------------------ brand */

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src="/app/app-icon.png"
        alt=""
        width={512}
        height={512}
        className="block size-9 rounded-[10px]"
      />
      <span className="font-heading text-[19px] leading-none font-bold tracking-[-0.02em] text-ink">
        {site.name}
      </span>
    </span>
  );
}

/* ---------------------------------------------------------------- buttons */

const buttonBase =
  "inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full px-6 font-body text-[15px] font-semibold whitespace-nowrap transition-[transform,box-shadow,background-color,color] duration-300 ease-bounce hover:scale-[1.03] active:scale-[0.98]";

/** Same buttons without any hover or press motion. */
const buttonStatic =
  "inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full px-6 font-body text-[15px] font-semibold whitespace-nowrap";

export const staticButtonStyles = {
  primary: `${buttonStatic} bg-brand text-white shadow-glow`,
  secondary: `${buttonStatic} bg-card text-ink ring-1 ring-line ring-inset`,
};

export const buttonStyles = {
  primary: `${buttonBase} bg-brand text-white shadow-glow hover:shadow-[0_16px_40px_-8px_#4f45eaa6]`,
  secondary: `${buttonBase} bg-card text-ink ring-1 ring-line ring-inset hover:ring-primary/40`,
  light: `${buttonBase} bg-white text-primary-strong shadow-card`,
  ghostLight: `${buttonBase} bg-white/10 text-white ring-1 ring-white/30 ring-inset hover:bg-white/20`,
};

export function PlayButton({
  variant = "primary",
  label = "Download for Android",
  className,
}: {
  variant?: keyof typeof buttonStyles;
  label?: string;
  className?: string;
}) {
  return (
    <a href={site.playStoreUrl} className={className ?? buttonStyles[variant]}>
      <PlayIcon className="size-[18px]" />
      {label}
    </a>
  );
}

/* --------------------------------------------------------------- headings */

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-card px-3.5 py-1.5 text-[13px] font-semibold text-ink shadow-card ring-1 ring-line">
      <span className="size-1.5 rounded-full bg-primary" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
}: {
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "center" | "left";
}) {
  const center = align === "center";
  return (
    <div
      className={`flex flex-col gap-4 ${center ? "items-center text-center" : "items-start text-left"}`}
    >
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="max-w-[820px] text-[42px] leading-[1.15] max-lg:text-[34px] max-md:text-[28px]">
        {title}
      </h2>
      {text && (
        <p
          className={`max-w-[540px] text-[17px] leading-[1.6] max-md:text-[15px] ${center ? "" : ""}`}
        >
          {text}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ phone */

/** A phone bezel around one of the app's screens (390x844 renders from Figma). */
export function Phone({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`relative rounded-[15%/7%] bg-[#14121f] p-[3.2%] shadow-[0_40px_80px_-30px_#2e159080,inset_0_0_0_1px_#ffffff1a] ${className}`}
    >
      <img
        src={src}
        alt={alt}
        width={390}
        height={844}
        loading={priority ? "eager" : "lazy"}
        className="block w-full rounded-[12.5%/5.8%]"
      />
      <span className="absolute top-[3.2%] left-1/2 mt-[2.4%] h-[3.4%] w-[30%] -translate-x-1/2 rounded-full bg-[#14121f]" />
    </div>
  );
}

/* -------------------------------------------------------------- app tiles */

export const apps = {
  WhatsApp: { short: "Wa", bg: "#25a244", fg: "#fff" },
  Facebook: { short: "Fb", bg: "#1877f2", fg: "#fff" },
  Instagram: { short: "Ig", bg: "#e1306c", fg: "#fff" },
  TikTok: { short: "Tk", bg: "#111111", fg: "#fff" },
  YouTube: { short: "Yt", bg: "#e62117", fg: "#fff" },
  Messenger: { short: "Ms", bg: "#8b5cf6", fg: "#fff" },
  Telegram: { short: "Tg", bg: "#229ed9", fg: "#fff" },
  Snapchat: { short: "Sc", bg: "#fffc00", fg: "#111" },
  Discord: { short: "Dc", bg: "#5865f2", fg: "#fff" },
  LinkedIn: { short: "In", bg: "#0a66c2", fg: "#fff" },
  X: { short: "X", bg: "#111111", fg: "#fff" },
  Reddit: { short: "Rd", bg: "#ff4500", fg: "#fff" },
  Spotify: { short: "Sp", bg: "#1db954", fg: "#fff" },
  Pinterest: { short: "Pi", bg: "#e60023", fg: "#fff" },
} as const;

export type AppName = keyof typeof apps;

export function AppTile({
  name,
  className = "size-10 text-[13px] rounded-[12px]",
}: {
  name: AppName;
  className?: string;
}) {
  const a = apps[name];
  return (
    <span
      aria-hidden="true"
      style={{ backgroundColor: a.bg, color: a.fg }}
      className={`inline-grid shrink-0 place-items-center font-body font-bold ${className}`}
    >
      {a.short}
    </span>
  );
}

/* ------------------------------------------------------------------ icons */

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export const PlayIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M5 3.6v16.8c0 .8.9 1.3 1.6.9l14.1-8.4c.7-.4.7-1.4 0-1.8L6.6 2.7C5.9 2.3 5 2.8 5 3.6Z" />
  </svg>
);
export const ArrowRight = (p: IconProps) => (
  <Icon {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Icon>
);
export const CheckIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Icon>
);
export const LockIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
    <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
  </Icon>
);
export const FingerprintIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 11v3a7 7 0 0 1-1.5 4.3M8 8.6A4.5 4.5 0 0 1 16.5 11v2a10 10 0 0 1-.6 3.4M7.5 12.5a12 12 0 0 1-1 4.5M5 9.5A7.5 7.5 0 0 1 19.4 9M19.5 12.5v.5a14 14 0 0 1-.4 3.3M14 19.5c.3-.6.6-1.2.8-1.9" />
  </Icon>
);
export const CopyIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="8.5" y="8.5" width="12" height="12" rx="3" />
    <path d="M15.5 8.5V6a2.5 2.5 0 0 0-2.5-2.5H6A2.5 2.5 0 0 0 3.5 6v7A2.5 2.5 0 0 0 6 15.5h2.5" />
  </Icon>
);
export const LayersIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="m12 3 9 5-9 5-9-5 9-5Z" />
    <path d="m3 13 9 5 9-5" />
  </Icon>
);
export const ShieldIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z" />
    <path d="m9 12 2 2 4-4" />
  </Icon>
);
export const CalculatorIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="5" y="3" width="14" height="18" rx="3" />
    <path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01" />
  </Icon>
);
export const PencilIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z" />
    <path d="m13.5 6.5 4 4" />
  </Icon>
);
export const ShortcutIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3.5" y="3.5" width="7" height="7" rx="2" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="2" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="2" />
    <path d="M17 14v6M14 17h6" />
  </Icon>
);
export const StorageIcon = (p: IconProps) => (
  <Icon {...p}>
    <ellipse cx="12" cy="6" rx="7.5" ry="3" />
    <path d="M4.5 6v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6M4.5 12v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6" />
  </Icon>
);
export const MoonIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
  </Icon>
);
export const GlobeIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17M12 3.5c2.3 2.4 3.5 5.2 3.5 8.5s-1.2 6.1-3.5 8.5c-2.3-2.4-3.5-5.2-3.5-8.5S9.7 5.9 12 3.5Z" />
  </Icon>
);
export const ChatIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M20.5 12a8 8 0 0 1-11.8 7L3.5 20.5 5 15.6A8 8 0 1 1 20.5 12Z" />
  </Icon>
);
export const PhoneIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </Icon>
);
export const MailIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="m4 7 8 6 8-6" />
  </Icon>
);
export const PlusIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 5v14M5 12h14" />
  </Icon>
);
export const MinusIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M5 12h14" />
  </Icon>
);
export const SparkIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M13 3 5 14h6l-1 7 8-11h-6l1-7Z" />
  </Icon>
);
export const ClockIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </Icon>
);
