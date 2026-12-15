"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSession } from "@/lib/auth-client";
import { LayoutDashboard, Settings, User } from "lucide-react";
import Link from "next/link";

const dropdownItems = [
  { label: "Dashboard", href: "/dashboard" , icon : LayoutDashboard},
  { label: "Profile", href: "/profile" ,icon: User},
  { label: "Settings", href: "/settings" ,icon : Settings },
];

export function NavAvatar() {
  const { data: session } = useSession();
  const user = session?.user;

  if (!user) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Avatar>
            <AvatarImage src={user.image ?? undefined} alt={user.name} />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-32">
        <DropdownMenuGroup>
          {dropdownItems.map((item) => (
            <DropdownMenuItem key={item.label} asChild>
              <Link
                href={item.href}
               className="flex items-center gap-2 text-[13px] font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer"
              >
                <span>{item.icon && <item.icon />}</span>
                {item.label}
              </Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <Link href="/sign-in">
            <DropdownMenuItem variant="destructive" className="font-semibold cursor-pointer">Sign out</DropdownMenuItem>
          </Link>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
