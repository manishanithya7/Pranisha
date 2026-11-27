import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { site } from "@/data/site";
import ScrollManager from "@/components/ScrollManager";
import MagneticCursor from "@/components/MagneticCursor";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const metadataBase = site.siteUrl ? new URL(site.siteUrl) : undefined;

export const metadata: Metadata = {
  metadataBase,
  title: { default: site.seo.title, template: `%s · ${site.name}` },
  description: site.seo.description,
  keywords: [...site.seo.keywords],
  applicationName: `${site.name} Portfolio`,
  authors: [{ name: site.name, url: site.github.profileUrl }],
  creator: site.name,
  alternates: site.siteUrl ? { canonical: `${site.siteUrl}/` } : undefined,
  openGraph: {
    type: "website",
    siteName: `${site.name} — Cybersecurity Portfolio`,
    title: site.seo.title,
    description: site.seo.description,
    ...(site.siteUrl ? { url: `${site.siteUrl}/` } : {}),
    images: [{ url: site.github.avatarUrl, width: 460, height: 460, alt: `${site.name} GitHub profile avatar` }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
    images: [site.github.avatarUrl],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#07080c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen bg-void font-sans text-paper antialiased">
        <a className="skip-link" href="#main-content">{site.copy.skipToContent}</a>
        <ScrollManager />
        <MagneticCursor />
        {children}
      </body>
    </html>
  );
}
