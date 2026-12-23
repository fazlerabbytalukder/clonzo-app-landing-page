/**
 * One place for everything about Clonzo that the page links to or repeats.
 * When the Google Play listing goes live, set `playStoreLive` to true and every
 * download button becomes a real link.
 */
export const site = {
  name: "Clonzo",
  publisher: "Iriduo Studio",
  tagline: "All accounts, one phone.",
  supportEmail: "iriduo.studio@gmail.com",
  siteUrl: "https://clonzo-app-landing-page.vercel.app",
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.clonzo.app",
  playStoreLive: false,
  privacyUrl: "https://iriduo-studio.pages.dev/privacy-policy",
  termsUrl: "https://iriduo-studio.pages.dev/terms-and-conditions",
};

export const mailto = `mailto:${site.supportEmail}`;

export const title = "Clonzo: Clone Apps and Use Two Accounts on Android";
export const description =
  "Clonzo makes a separate copy of the apps on your Android phone, so you can use two accounts side by side. Free, with groups, a PIN lock and screen time.";

export const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#faq", label: "FAQ" },
];
