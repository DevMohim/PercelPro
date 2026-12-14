export type NavLink = {
  label: string;
  href: string;
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Track Parcel", href: "/track" },
  { label: "Pricing", href: "/pricing" },
  { label: "Branches", href: "/branches" },
];

/** Matches the exact route and its nested routes, without a `startsWith` false positive. */
export function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}
