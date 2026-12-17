import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { hankenGrotesk, jetbrainsMono, sourceSerif } from "./fonts";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, SITE_URL, socialMetadata } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: DEFAULT_TITLE, template: "%s — Zack Adams" },
  description: DEFAULT_DESCRIPTION,
  icons: { icon: "/images/monogram.svg" },
  ...socialMetadata(DEFAULT_TITLE, DEFAULT_DESCRIPTION),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sourceSerif.variable} ${hankenGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="flex min-h-screen flex-col bg-canvas font-sans text-body">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
