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
    <nav className="dash-nav">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={path === link.href ? "active" : ""}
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
