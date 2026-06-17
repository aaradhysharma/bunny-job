import type { Metadata } from "next";
import { JetBrains_Mono, Inter } from "next/font/google";
import { profile } from "@/lib/profile";
import "./globals.css";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.title}`,
  description:
    "Quality Engineer (CSQA) specializing in verification & validation for pharma and medical devices. Seeking full-time roles with H1B sponsorship; open to relocating anywhere in the US.",
  keywords: [
    "Quality Engineer",
    "CSQA",
    "Verification and Validation",
    "V&V",
    "Medical Device Quality",
    "Pharma Quality",
    "H1B sponsorship",
    "Altium Designer",
    "OrCAD",
  ],
  openGraph: {
    title: `${profile.name} — ${profile.title}`,
    description:
      "Verification & validation engineer in life sciences. Open to full-time roles with H1B sponsorship, anywhere in the US.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${mono.variable} ${sans.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
