import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

// next/font downloads at build time and self-hosts — no external font requests at runtime
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://robot-reports.org"),
  title: "Robot Reports — what happened with that delivery robot?",
  description:
    "A public record of how sidewalk delivery robots are showing up in cities. Saw one? Tell us about it.",
  openGraph: {
    title: "Robot Reports",
    description:
      "A public record of how sidewalk delivery robots are showing up in cities.",
    type: "website",
    url: "https://robot-reports.org",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
