import type { ReactNode } from "react";

import { Logo } from "@/components/brand/logo";
import { cn } from "@/lib/utils";

type AuthCardProps = {
  children: ReactNode;
  className?: string;
};

export function AuthCard({ children, className }: AuthCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/70 bg-surface p-6 shadow-[0_32px_80px_-32px_rgba(2,6,23,0.75)] ring-1 ring-black/5 sm:p-8",
        className
      )}
    >
      <Logo href="/" className="mb-6" />
      {children}
    </div>
  );
}
