"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Home, Map, Zap } from "lucide-react";
import logoImage from "../../../public/apple-icon.png";
import { useSession } from "@/lib/auth-client";

import { NavAvatar } from "./NavAvatar";

const routes = [
  { href: "/", label: "Home", icon: Home },
  { href: "/branches", label: "Branches", icon: Map },
  { href: "/pricing", label: "Pricing", icon: Zap },
];

const isActive = (path: string) =>
  typeof window !== "undefined" &&
  (window.location.pathname === path ||
    window.location.pathname.startsWith(path + "/"));

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 shrink-0">
      <Image
        src={logoImage}
        alt="ParcelPro logo"
        width={32}
        height={32}
        className="size-8 rounded-md"
      />
      <span className="text-xl font-bold text-foreground">ParcelPro</span>
    </Link>
  );
}

function NavRoutes() {
  return (
    <div className="hidden sm:flex items-center gap-8">
      {routes.map((r) => {
        const active = isActive(r.href);
        const Icon = r.icon;

        return (
          <Link
            key={r.href}
            href={r.href}
            className={cn(
              "text-[13px] font-medium text-muted-foreground hover:text-primary transition-colors",
              active && "text-primary",
            )}
          >
            <div className="flex flex-col items-center gap-0.5">
              <Icon
                className={cn(
                  "h-4 w-4",
                  active ? "text-primary" : "text-muted-foreground",
                )}
              />
              <span className="text-sm font-medium">{r.label}</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

function CtaButtons() {
  return (
    <div className="flex items-center gap-3 shrink-0">
      <Link
        href="/sign-in"
        className="inline-flex items-center rounded-md border border-primary bg-transparent px-4 py-2 text-[13px] font-medium text-primary whitespace-nowrap transition-all duration-200 hover:bg-primary/10 hover:-translate-y-0.5 active:scale-95 motion-reduce:transition-none motion-reduce:transform-none"
      >
        Sign In
    </Link>
    <Link
      href="/merchant/sign-up"
      className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-[13px] font-medium text-primary-foreground whitespace-nowrap shadow-sm transition-all duration-200 hover:bg-primary/90 hover:shadow-md hover:-translate-y-0.5 active:scale-95 motion-reduce:transition-none motion-reduce:transform-none"
    >
      Become a Merchant
    </Link>
  </div>)
}

// function NavbarShell({ children }: { children: React.ReactNode }) {
//   return (
//     <nav className="fixed inset-x-0 top-0 z-50 bg-surface/95 backdrop-blur-md border-b border-border/50 transition-shadow duration-200 motion-reduce:transition-none supports-backdrop-filter:bg-surface/85">
//       <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-3">
//         <div className="flex items-center justify-between flex-col sm:flex-row gap-4">
//           {children}
//         </div>
//       </div>
//     </nav>
//   );
// }

// export function NavLinks() {
//   return (
//     <NavbarShell>
//       <Logo />
//       <div className="flex items-center gap-8">
//         <NavRoutes />
//         <CtaButtons />
//       </div>
//     </NavbarShell>
//   );
// }

export function Navbar() {
  const {data: session} = useSession();
  const user = session?.user;
  return (
    <div className="fixed inset-x-0 top-0 z-50 bg-surface/95 backdrop-blur-md border-b border-border/50 transition-shadow duration-200 motion-reduce:transition-none supports-backdrop-filter:bg-surface/85">
      <div className="max-w-350 mx-auto px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between flex-col sm:flex-row gap-4">
          <Logo />
          <NavRoutes />
          {user ? <NavAvatar /> : <CtaButtons />}
        </div>
      </div>
    </div>
  );
}
