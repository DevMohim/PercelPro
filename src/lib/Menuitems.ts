import {
  LayoutDashboard,
  Building2,
  Users,
  DollarSign,
  Settings,
  Package,
  PackagePlus,
  PackageCheck,
  Send,
  Truck,
  CreditCard,
  User,
  Wallet,
  Store,
  type LucideIcon,
} from "lucide-react";

export type MenuItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const menuItems: Record<string, MenuItem[]> = {
  admin: [
    { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { label: "Branches", href: "/admin/branches", icon: Building2 },
    { label: "Users", href: "/admin/users", icon: Users },
    {
      label: "COD Collection",
      href: "/admin/cod-collection",
      icon: DollarSign,
    },
    { label: "Settings", href: "/admin/settings", icon: Settings },
  ],

  customer: [
    { label: "Dashboard", href: "/customer/dashboard", icon: LayoutDashboard },
    { label: "Book Parcel", href: "/customer/book", icon: PackagePlus },
    { label: "My Parcels", href: "/customer/parcels", icon: Package },
    { label: "Payments", href: "/customer/payments", icon: CreditCard },
    { label: "Profile", href: "/customer/profile", icon: User },
  ],

  "branch-operator": [
    { label: "Dashboard", href: "/operator/dashboard", icon: LayoutDashboard },
    { label: "Receive Parcels", href: "/operator/receive", icon: PackageCheck },
    { label: "Dispatch Parcels", href: "/operator/dispatch", icon: Send },
    { label: "My Parcels", href: "/operator/parcels", icon: Truck },
    { label: "COD Collection", href: "/operator/cod", icon: Wallet },
  ],

  merchant: [
    { label: "Dashboard", href: "/merchant/dashboard", icon: LayoutDashboard },
    { label: "Book Parcel", href: "/merchant/book", icon: PackagePlus },
    { label: "My Parcels", href: "/merchant/parcels", icon: Package },
    { label: "Payments", href: "/merchant/payments", icon: CreditCard },
    { label: "Profile", href: "/merchant/profile", icon: Store },
  ],
};
