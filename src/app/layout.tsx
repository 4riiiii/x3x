import type { Metadata } from "next";
import { Archivo, Bowlby_One, Michroma, VT323, Yellowtail } from "next/font/google";
import { Header } from "@/components/Header";
import { Ticker } from "@/components/Ticker";
import { SITE_NAME, TAGLINE } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({ variable: "--f-archivo", subsets: ["latin"] });
const bowlby = Bowlby_One({ variable: "--f-bowlby", weight: "400", subsets: ["latin"] });
const michroma = Michroma({ variable: "--f-michroma", weight: "400", subsets: ["latin"] });
const vt323 = VT323({ variable: "--f-vt323", weight: "400", subsets: ["latin"] });
const yellowtail = Yellowtail({ variable: "--f-yellowtail", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: `${SITE_NAME}: ${TAGLINE}`, template: `%s | ${SITE_NAME}` },
  description: "Pick a mood, watch a great short film or comedy sketch, leave a one-line review.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fonts = [archivo, bowlby, michroma, vt323, yellowtail].map((f) => f.variable).join(" ");
  return (
    <html lang="en" className={`${fonts} antialiased`} data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col font-sans">
        <a href="#main" className="sr-only z-50 bg-acid p-3 font-bold focus:not-sr-only focus:absolute focus:left-2 focus:top-2">
          Skip to the good stuff
        </a>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <footer className="bg-ink px-4 pb-24 pt-8 text-center font-vhs text-xl text-cream">
          <p>{SITE_NAME} is not a real shopping channel. Nothing here costs money.</p>
          <p>*Claims not tested on anyone.</p>
        </footer>
        <Ticker />
      </body>
    </html>
  );
}
