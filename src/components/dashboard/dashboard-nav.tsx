"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  List,
  MessageCircle,
  Plus,
  UserRound,
} from "lucide-react";
const links = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/listings", label: "My listings", icon: List },
  { href: "/dashboard/inquiries", label: "Inquiries", icon: MessageCircle },
  { href: "/dashboard/profile", label: "My profile", icon: UserRound },
];
export function DashboardNav() {
  const path = usePathname();
  return (
    <nav className="grid gap-1 max-[720px]:flex max-[720px]:min-w-max max-[720px]:gap-1 [&_a]:flex [&_a]:items-center [&_a]:gap-[10px] [&_a]:rounded-lg [&_a]:p-[10px] [&_a]:text-xs [&_a]:text-muted [&_a:hover]:bg-soft [&_a:hover]:font-[650] [&_a:hover]:text-accent max-[720px]:[&_a]:p-[9px] max-[720px]:[&_a]:text-[10px]">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={
            path === link.href ? "bg-soft font-[650] text-accent" : ""
          }
        >
          <link.icon size={15} />
          {link.label}
        </Link>
      ))}
      <Link href="/dashboard/listings/create">
        <Plus size={15} />
        Post a listing
      </Link>
    </nav>
  );
}
