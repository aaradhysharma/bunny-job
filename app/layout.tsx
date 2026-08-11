import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google";
import { ClickTracker } from "@/components/ClickTracker";
import { profile } from "@/lib/profile";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["opsz"],
});

const sans = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profile.name} - ${profile.title}`,
  description:
    "Quality engineer (CSQA) specializing in verification & validation for pharmaceutical and medical-device products. Seven years across regulated quality systems. Open to relocating anywhere in the US.",
  keywords: [
    "Quality Engineer",
    "CSQA",
    "Verification and Validation",
    "V&V",
    "Medical Device Quality",
    "Pharmaceutical Quality",
    "Altium Designer",
    "OrCAD",
    "Quality Assurance",
  ],
  openGraph: {
    title: `${profile.name} - ${profile.title}`,
    description:
      "Verification & validation engineer in life sciences. Seven years of regulated quality work. Open to full-time roles anywhere in the US.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body className="font-sans antialiased">
        {children}
        <ClickTracker />
      </body>
    </html>
  );
}
