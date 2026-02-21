"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell } from "lucide-react";

import NotificationsModal from "@components/layout/NotificationsModal";

export default function Header() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);

  function handleBellClick() {
    setShowNotifications(true);
    setHasUnread(false);
  }

  return (
    <>
      <header className="flex h-16 items-center justify-between border-b border-textSecondary/10 bg-surface px-4 md:px-8">
        <Link href="/" className="text-lg font-extrabold text-textPrimary">
          BodyBrief
        </Link>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={handleBellClick}
            className="relative rounded-full p-2 text-textSecondary transition hover:bg-background hover:text-textPrimary"
            aria-label="Notificaciones"
          >
            <Bell className="h-5 w-5" />
            {hasUnread && (
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-warning" />
            )}
          </button>

          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-white"
            aria-label="Perfil de usuario"
          >
            P
          </button>
        </div>
      </header>

      {showNotifications && (
        <NotificationsModal onClose={() => setShowNotifications(false)} />
      )}
    </>
  );
}
