import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type AuthHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  badge?: ReactNode;
  className?: string;
};

export function AuthHeader({
  eyebrow,
  title,
  subtitle,
  badge,
  className,
}: AuthHeaderProps) {
  return (
    <div className={cn("space-y-2", className)}>
      {badge ? (
        <div className="mb-3">{badge}</div>
      ) : (
        <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
          {eyebrow}
        </p>
      )}

      <h1 className="font-heading text-2xl font-extrabold tracking-tight text-brand-dark sm:text-[28px]">
        {title}
      </h1>
      <p className="text-sm leading-6 text-muted-foreground">{subtitle}</p>
    </div>
  );
}
