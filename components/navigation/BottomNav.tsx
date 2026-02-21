"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navItems } from "@lib/navItems";

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="rounded-t-3xl border border-white/60 bg-surface/90 p-2 shadow-soft backdrop-blur">
      <ul className="grid grid-cols-4 gap-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                className={[
                  "flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 text-xs transition",
                  isActive
                    ? "bg-background font-bold text-textPrimary"
                    : "text-textSecondary hover:bg-background",
                ].join(" ")}
              >
                <Icon className="h-5 w-5" />
                <span className="leading-none">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
