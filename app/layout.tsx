import type { Metadata } from "next";
import { Archivo, Barlow, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const sans = Barlow({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "500", "600", "700"] });
// Display: variable Archivo, width axis gives the wide technical headline cut.
const display = Archivo({ subsets: ["latin"], variable: "--font-archivo", axes: ["wdth"] });
const mono = IBM_Plex_Mono({ subsets: ["latin"], variable: "--font-plex-mono", weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  title: "Jonathan Lance S. Mayo · Web Developer, Systems Integrator",
  description:
    "Portfolio of Jonathan Lance S. Mayo: web developer, systems integrator, programmer and business analyst. Projects, tech stacks and certifications.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${sans.variable} ${display.variable} ${mono.variable} font-sans`}>
      <body>{children}</body>
    </html>
  );
}
