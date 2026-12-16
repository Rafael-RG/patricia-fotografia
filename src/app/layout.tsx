import type { Metadata } from "next";
import { Manrope, Zilla_Slab } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { siteConfig } from "@/content/site";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], weight: ["400", "600"], display: "swap" });
const zillaSlab = Zilla_Slab({ variable: "--font-zilla-slab", subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: { type: "website", locale: "es_UY", siteName: siteConfig.name, title: siteConfig.name, description: siteConfig.description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-UY" className={`${manrope.variable} ${zillaSlab.variable}`}><body suppressHydrationWarning><a className="skip-link" href="#main-content">Saltar al contenido</a><Header /><main id="main-content">{children}</main><Footer /></body></html>;
}
