import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";

import { Navbar } from "@/components/layout/navbar";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ParcelPro — Courier management platform",
    template: "%s | ParcelPro",
  },
  description:
    "Book, track, and manage parcel deliveries across Bangladesh with ParcelPro.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} h-full scroll-pt-16 antialiased lg:scroll-pt-[72px]`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:ring-2 focus:ring-ring focus:outline-none"
        >
          Skip to content
        </a>

        <Navbar />

        <main
          id="main-content"
          className="flex flex-1 flex-col pt-16 lg:pt-[72px]"
        >
          {children}
        </main>
      </body>
    </html>
  );
}
