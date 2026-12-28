import type { Metadata } from "next";
import Link from "next/link";
import { Archivo, Bodoni_Moda, Caveat } from "next/font/google";
import { Header } from "@/components/Header";
import { Page } from "@/components/Page";
import { Ticker } from "@/components/Ticker";
import { SITE_NAME, TAGLINE } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({ variable: "--f-archivo", subsets: ["latin"] });
const bodoni = Bodoni_Moda({ variable: "--f-bodoni", subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"] });
const caveat = Caveat({ variable: "--f-caveat", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: `${SITE_NAME}: ${TAGLINE}`, template: `%s | ${SITE_NAME}` },
  description: "Pick a mood, watch a great short film or comedy sketch, leave a one-line review.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fonts = [archivo, bodoni, caveat].map((f) => f.variable).join(" ");
  return (
    <html lang="en" className={`${fonts} antialiased`} data-scroll-behavior="smooth">
      <body className="flex h-dvh flex-col overflow-hidden font-sans">
        <a href="#main" className="sr-only z-50 bg-paper p-3 font-bold focus:not-sr-only focus:absolute focus:left-2 focus:top-2">
          Skip to content
        </a>
        <Header />
        <Page>
          <main id="main" className="flex-1 shrink-0">{children}</main>
          <footer className="paper-wine px-4 pb-24 pt-10 text-center">
            <p className="font-hand text-3xl">thank you for watching</p>
            <p className="mt-2 text-sm">{SITE_NAME} is free to watch. No account needed.</p>
            <p className="mt-2"><Link href="/privacy" className="inline-flex min-h-11 items-center text-sm underline">privacy</Link></p>
          </footer>
          <Ticker />
        </Page>
      </body>
    </html>
  );
}
