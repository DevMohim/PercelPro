import Link from "next/link";

import { cn } from "@/lib/utils";

type LogoProps = {
  href?: string | null;
  className?: string;
  onClick?: () => void;
};

function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-8 shrink-0 place-items-center rounded-[10px] bg-primary text-primary-foreground shadow-sm lg:size-9",
        className
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="size-5 lg:size-[22px]"
        focusable="false"
      >
        <path
          d="M12 3.25 20 7.5l-8 4.25L4 7.5l8-4.25Z"
          fill="currentColor"
          fillOpacity="0.25"
        />
        <path
          d="M12 3.25 20 7.5v9L12 20.75 4 16.5v-9l8-4.25Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M4 7.5 12 11.75l8-4.25M12 11.75v9"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function Logo({ href = "/", className, onClick }: LogoProps) {
  const content = (
    <>
      <LogoMark />
      <span className="font-heading text-[17px] font-extrabold tracking-tight text-brand-dark lg:text-lg">
        Parcel<span className="text-primary">Pro</span>
      </span>
    </>
  );

  if (!href) {
    return (
      <span className={cn("inline-flex items-center gap-2.5", className)}>
        {content}
      </span>
    );
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-label="ParcelPro home"
      className={cn(
        "inline-flex items-center gap-2.5 rounded-lg transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:outline-none",
        className
      )}
    >
      {content}
    </Link>
  );
}
