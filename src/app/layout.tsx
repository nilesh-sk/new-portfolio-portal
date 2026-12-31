import type { Metadata } from "next";
import { Roboto, Roboto_Mono } from "next/font/google";
import localFont from "next/font/local";
import { Footer } from "@/layout/Footer";
import { Header } from "@/layout/Header";
import { LanguageProvider } from "@/layout/LanguageProvider";
import "./globals.css";

const heading = Roboto({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "700", "900"],
});

const body = localFont({
  src: "./fonts/open-sans-latin.woff2",
  variable: "--font-body",
  weight: "400 700",
});

const label = Roboto_Mono({
  variable: "--font-label",
  subsets: ["latin"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "Portfolio | Metapercept",
  description:
    "Discover how we deliver end-to-end solutions in software engineering, technical writing, DITA XML, and content architecture.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${heading.variable} ${body.variable} ${label.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <LanguageProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-blue focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to content
          </a>
          <Header />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
