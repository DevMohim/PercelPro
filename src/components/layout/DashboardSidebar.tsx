"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { signOut, useSession } from "@/lib/auth-client";
import { menuItems, type MenuItem } from "@/lib/Menuitems";
import { cn } from "@/lib/utils";
import { LogOut, Truck } from "lucide-react";

type Role = keyof typeof menuItems;

const roleLabels: Record<Role, string> = {
  admin: "Admin",
  customer: "Customer",
  "branch-operator": "Branch Operator",
  merchant: "Merchant",
};

function isRole(value: unknown): value is Role {
  return typeof value === "string" && Object.hasOwn(menuItems, value);
}

export function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const user = session?.user;

  const rawRole = user?.role;
  const role: Role | null = isRole(rawRole) ? rawRole : null;
  const items: MenuItem[] = role ? menuItems[role] : [];

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const handleLogout = async () => {
    await signOut({
      fetchOptions: {
        onSuccess: () => router.push("/sign-in"),
      },
    });
  };

  return (
    <Sidebar className="border-r border-border bg-surface">
      <SidebarHeader className="px-5 py-5">
        <div className="flex items-center gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
            <Truck className="size-5" aria-hidden />
          </div>
          <div className="min-w-0">
            <p className="font-heading text-base font-semibold text-foreground">
              ParcelPro
            </p>
            <p className="text-xs text-muted-foreground">
              {role ? roleLabels[role] : "Dashboard"}
            </p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-3">
        <SidebarGroup className="p-0">
          <SidebarGroupLabel className="px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Navigation
          </SidebarGroupLabel>

          <SidebarMenu className="mt-2 gap-1">
            {isPending &&
              Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="h-10 animate-pulse rounded-lg bg-muted/40 motion-reduce:animate-none"
                />
              ))}

            {!isPending && !role && (
              <p className="px-3 py-2 text-sm text-muted-foreground">
                No navigation available.
              </p>
            )}

            {!isPending &&
              items.map((item) => {
                const active = isActive(item.href);
                const Icon = item.icon;

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={active}
                      className={cn(
                        "h-10 rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:bg-primary/5 hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary",
                        active &&
                          "bg-primary/10 text-primary hover:bg-primary/10 hover:text-primary",
                      )}
                    >
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                      >
                        <Icon className="size-4 shrink-0" aria-hidden />
                        <span>{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-border p-3">
        <div className="flex items-center gap-3 rounded-lg p-2">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
            {user?.name?.charAt(0).toUpperCase() ?? "U"}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">
              {user?.name ?? "Signed in"}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {user?.email}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-danger transition-colors duration-200 hover:bg-danger/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <LogOut className="size-4" aria-hidden />
          Logout
        </button>
      </SidebarFooter>
    </Sidebar>
  );
}
