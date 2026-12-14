"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

import { isActivePath, navLinks } from "./nav-links";

type MobileNavProps = {
  onNavigate: () => void;
  pathname: string;
};

export function MobileNav({ onNavigate, pathname }: MobileNavProps) {
  return (
    <SheetContent
      side="right"
      className="gap-0 p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-sm"
    >
      <SheetTitle className="sr-only">Main navigation</SheetTitle>
      <SheetDescription className="sr-only">
        Browse ParcelPro pages, sign in, or register as a merchant.
      </SheetDescription>

      <div className="flex h-16 items-center border-b border-border px-4 pr-14 sm:px-6">
        <Logo onClick={onNavigate} />
      </div>

      <nav
        aria-label="Mobile navigation"
        className="flex flex-col gap-1 overflow-y-auto p-3"
      >
        {navLinks.map((link) => {
          const active = isActivePath(pathname, link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex min-h-11 items-center rounded-lg px-3 text-base font-medium transition-colors",
                active
                  ? "bg-primary/8 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-2 border-t border-border p-4">
        <Button asChild variant="outline" size="lg" className="h-11">
          <Link href="/sign-in" onClick={onNavigate}>
            Sign In
          </Link>
        </Button>
        <Button asChild size="lg" className="h-11">
          <Link href="/merchant/sign-up" onClick={onNavigate}>
            Become a Merchant
            <ArrowRight data-icon="inline-end" />
          </Link>
        </Button>
      </div>
    </SheetContent>
  );
}
