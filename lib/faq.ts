import { mailto, site } from "./site";

/**
 * The FAQ, shared by the page and its structured data. `a` is plain text;
 * `link` turns one phrase inside it into a link on the page.
 */
export const faqs: { q: string; a: string; link?: { text: string; href: string } }[] = [
  {
    q: "How does Clonzo work?",
    a: "It makes a separate copy of an app you already have installed. Each copy keeps its own data, so you can sign in to a different account in each one.",
  },
  {
    q: "Can I clone every app?",
    a: "No. System apps and some protected apps may not open as clones, and Google sign-in can fail inside a copy. Some services also limit how many accounts one person may have, so check their rules first.",
  },
  {
    q: "How many clones can I make?",
    a: "As many as your phone's free storage and memory allow.",
  },
  {
    q: "Is Clonzo free?",
    a: "Yes. Clonzo shows no ads of its own and has nothing to buy. An app you clone may still show its own ads.",
  },
  {
    q: "Does cloning change my original app?",
    a: "No. The app you installed and its account stay as they were.",
  },
  {
    q: "What does Security Lock do?",
    a: "It asks for your PIN, fingerprint or face before a locked clone or group opens.",
  },
  {
    q: "Will I get my chats back on a new phone?",
    a: "No. A backup file keeps your clone list and preferences. Logins, chats and your PIN are not in it, so you sign in again.",
  },
  {
    q: "What does Clonzo send?",
    a: "Error reports and a small daily check-in, both on by default. Turn them off in Preferences > Send error reports. The Privacy Policy explains the details.",
    link: { text: "Privacy Policy", href: site.privacyUrl },
  },
  {
    q: "Which phones does it run on?",
    a: "Android 7.0 or newer on ARM phones.",
  },
  {
    q: "How do I contact support?",
    a: `Write to ${site.supportEmail}.`,
    link: { text: site.supportEmail, href: mailto },
  },
];
