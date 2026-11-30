"use client";

import { Home, Newspaper, ShoppingBag, UserCircle, Wrench } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Home", href: "/", Icon: Home },
  { label: "Posts", href: "/posts", Icon: Newspaper },
  { label: "Orders", href: "/#orders", Icon: ShoppingBag },
  { label: "Tools", href: "/#tools", Icon: Wrench },
  { label: "You", href: "#account", Icon: UserCircle, mobileOnly: true },
];

export default function Navbar() {
  const pathname = usePathname() ?? "/";

  return (
    <nav className="main-navbar" aria-label="Navigasi utama">
      {navItems.map(({ label, href, Icon, mobileOnly }) => {
        const active = (label === "Home" && pathname === "/") || (label === "Posts" && pathname.startsWith("/posts"));

        return (
        <Link key={label} href={href} className={`nav-item ${active ? "active" : ""} ${mobileOnly ? "nav-item-mobile-only" : ""}`} aria-current={active ? "page" : undefined}>
          <Icon size={21} strokeWidth={1.9} aria-hidden="true" />
          <span>{label}</span>
        </Link>
        );
      })}
    </nav>
  );
}