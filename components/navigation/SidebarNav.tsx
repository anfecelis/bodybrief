"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navItems, secondaryNavItems } from "@lib/navItems";

export default function SidebarNav() {
  const pathname = usePathname();

  function linkClass(href: string) {
    const isActive = pathname === href;
    return [
      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition",
      isActive
        ? "bg-primary/10 font-semibold text-primary"
        : "text-textSecondary hover:bg-background hover:text-textPrimary",
    ].join(" ");
  }

  return (
    <nav className="flex h-full w-full flex-col justify-between p-4">
      <div>
        <ul className="space-y-1">
          {navItems.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link href={href} className={linkClass(href)}>
                <Icon className="h-5 w-5" />
                <span>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <ul className="space-y-1 border-t border-textSecondary/10 pt-4">
        {secondaryNavItems.map(({ href, label, icon: Icon }) => (
          <li key={href}>
            <Link href={href} className={linkClass(href)}>
              <Icon className="h-5 w-5" />
              <span>{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
