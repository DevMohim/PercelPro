"use client";

import { ArrowRight, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

import { isActivePath, navLinks } from "./nav-links";
import { MobileNav } from "./mobile-nav";

function useScrolled(offset = 8) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);

  return scrolled;
}

export function Navbar() {
  const pathname = usePathname();
  const scrolled = useScrolled();

  // Keyed by the route the drawer was opened on, so navigating closes it
  // without an effect.
  const [openedOnPath, setOpenedOnPath] = useState<string | null>(null);
  const mobileOpen = openedOnPath === pathname;
  const closeMobileNav = () => setOpenedOnPath(null);

  return (
    <Sheet
      open={mobileOpen}
      onOpenChange={(open) => setOpenedOnPath(open ? pathname : null)}
    >
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 bg-surface/95 backdrop-blur-md transition-shadow duration-200 motion-reduce:transition-none supports-backdrop-filter:bg-surface/85",
          // Hairline drawn as a pseudo-element so the fixed height stays exact.
          "after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:transition-colors",
          scrolled
            ? "shadow-nav after:bg-border"
            : "shadow-none after:bg-border/60"
        )}
      >
        <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-4 sm:px-6 lg:h-[72px] lg:grid-cols-[1fr_auto_1fr] lg:px-8">
          <Logo />

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {navLinks.map((link) => {
              const active = isActivePath(pathname, link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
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

          <div className="flex items-center justify-end gap-2">
            <Button
              asChild
              variant="ghost"
              className="hidden h-10 px-4 text-muted-foreground hover:text-foreground lg:inline-flex"
            >
              <Link href="/sign-in">Sign In</Link>
            </Button>

            <Button
              asChild
              className="hidden h-10 px-4 shadow-sm hover:bg-primary/90 sm:inline-flex"
            >
              <Link href="/merchant/sign-up">
                Become a Merchant
                <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>

            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon-lg"
                aria-label="Open navigation menu"
                className="-mr-1 text-foreground hover:bg-muted lg:hidden"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
          </div>
        </div>
      </header>

      <MobileNav pathname={pathname} onNavigate={closeMobileNav} />
    </Sheet>
  );
}
