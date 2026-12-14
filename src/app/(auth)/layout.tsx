import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { AuthBackdrop } from "@/components/auth/auth-backdrop";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-dvh flex-1 flex-col overflow-hidden">
      <AuthBackdrop />

      <div className="relative z-10 flex flex-1 flex-col">
        <header className="flex items-center justify-between px-4 py-5 sm:px-6 lg:px-10">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:outline-none"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to home
          </Link>

          <span className="hidden text-xs font-medium tracking-wide text-white/60 sm:block">
            Bangla Express Courier Ltd.
          </span>
        </header>

        <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6 sm:py-10">
          <div className="w-full max-w-135">{children}</div>
        </main>

        <footer className="px-4 pb-6 text-center text-xs text-white/60 sm:px-6">
          © 2026 ParcelPro · All rights reserved
        </footer>
      </div>
    </div>
  );
}
