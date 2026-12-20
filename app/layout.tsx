import type { Metadata } from "next";
import { Poppins, Unbounded } from "next/font/google";
import "./globals.css";

/** Headings */
const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

/** Body text */
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Duplix: One phone. Multiple accounts.",
  description:
    "Duplix makes a second, separate copy of the apps on your Android phone, so you can stay signed in to more than one account side by side.",
  icons: {
    icon: "/app/app-icon.png",
    apple: "/app/app-icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${unbounded.variable} ${poppins.variable}`}>
      <body>{children}</body>
    </html>
  );
}
