"use client";

import { useEffect } from "react";
import { Bell, X } from "lucide-react";

interface NotificationsModalProps {
  onClose: () => void;
}

const notifications = [
  {
    id: "welcome",
    title: "Bienvenido a BodyBrief",
    message:
      "Tu aplicación aliada para el registro de hábitos, estados de ánimo y comportamiento del sueño y del dolor. Los reportes diarios ayudarán a los médicos a revisar tus patrones y tomar mejores decisiones.",
    time: "Ahora",
  },
];

export default function NotificationsModal({ onClose }: NotificationsModalProps) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-end bg-black/20 backdrop-blur-sm p-4 pt-16"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-2xl bg-surface shadow-xl border border-textSecondary/10 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-textSecondary/10">
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-textSecondary" />
            <span className="text-sm font-bold text-textPrimary">Notificaciones</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1 text-textSecondary transition hover:bg-background hover:text-textPrimary"
            aria-label="Cerrar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Notification list */}
        <ul>
          {notifications.map((n) => (
            <li key={n.id} className="flex gap-3 px-5 py-4">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Bell className="h-4 w-4" />
              </span>
              <div className="min-w-0 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-textPrimary">{n.title}</span>
                  <span className="shrink-0 text-[10px] text-textSecondary">{n.time}</span>
                </div>
                <p className="text-xs leading-relaxed text-textSecondary">{n.message}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
