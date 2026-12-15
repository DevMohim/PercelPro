import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";

import "./globals.css";

import { FlashToasts } from "@/components/flash-toasts";
import { Toaster } from "@/components/ui/sonner";
import { NavLinks } from "@/components/layout/navbar";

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} h-full scroll-pt-16 antialiased lg:scroll-pt-[72px]`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <NavLinks />
        {children}
        <FlashToasts />
        <Toaster />
      </body>
    </html>
  );
}
