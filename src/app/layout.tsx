import type { Metadata, Viewport } from "next";
import { Archivo, Fraunces, Manrope } from "next/font/google";
import { getProfile } from "@/data/data";
import "./globals.css";

const disp = Fraunces({ subsets: ["latin"], axes: ["opsz", "SOFT"], variable: "--font-disp", display: "swap" });
const lab = Archivo({ subsets: ["latin"], variable: "--font-lab", display: "swap" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const p = await getProfile();
  return {
    title: `${p.name} | Portfolio ${p.year}`,
    description: `${p.name}, ${p.role}. Portfolio, education, products and contact.`,
  };
}

export const viewport: Viewport = { themeColor: "#1b1b1b", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${disp.variable} ${lab.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
