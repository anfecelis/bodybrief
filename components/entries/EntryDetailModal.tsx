"use client";

import { useEffect, useState } from "react";

import type { Entry } from "@app-types/symptoms";

import { moods } from "@lib/moods";
import { habitDefinitions } from "@mock/habits";
import { formatIsoDate } from "@lib/dates";

import PrimaryButton from "@components/ui/PrimaryButton";

interface EntryDetailModalProps {
  entry: Entry;
  onDelete: (id: string) => void;
  onClose: () => void;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl bg-background px-4 py-3 space-y-1">
      <div className="text-xs font-semibold uppercase tracking-wide text-textSecondary">{title}</div>
      <div className="text-sm text-textPrimary">{children}</div>
    </div>
  );
}

export default function EntryDetailModal({ entry, onDelete, onClose }: EntryDetailModalProps) {
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const moodIndex = Math.round(entry.mood / 2.5);
  const moodEntry = moods[Math.min(moodIndex, moods.length - 1)];

  const activeHabits = habitDefinitions.filter((h) => {
    const v = entry.habits?.[h.key];
    return h.type === "boolean" ? v === true : typeof v === "number" && v > 0;
  });

  function handleDelete() {
    onDelete(entry.id);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-surface shadow-xl flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header — static */}
        <div className="flex items-center justify-between gap-3 px-6 pt-6 pb-4 shrink-0">
          <div>
            <div className="text-base font-bold text-textPrimary">{formatIsoDate(entry.date)}</div>
            <div className="text-xs text-textSecondary">Detalle del registro</div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-textSecondary transition hover:bg-background hover:text-textPrimary"
            aria-label="Cerrar"
          >
            ✕
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 space-y-3 pb-4">
          <Section title="😴 Sueño">
            <span>{entry.sleepHours}h dormidas · Calidad {entry.sleepQuality}/10</span>
          </Section>

          <Section title="🩺 Síntomas">
            <span>Energía {entry.energy}/10 · Dolor {entry.pain}/10</span>
          </Section>

          <Section title="😄 Humor">
            {moodEntry ? (
              <span>{moodEntry.emoji} {moodEntry.label}</span>
            ) : (
              <span>{entry.mood}/10</span>
            )}
          </Section>

          {activeHabits.length > 0 && (
            <Section title="🏃 Hábitos">
              <ul className="space-y-1 mt-1">
                {activeHabits.map((h) => {
                  const v = entry.habits[h.key];
                  return (
                    <li key={h.key} className="flex items-center gap-2">
                      <span>{h.emoji ?? "✨"}</span>
                      <span>
                        {h.type === "boolean"
                          ? h.label
                          : `${h.label}: ${v as number} ${h.unit ?? ""}`.trim()}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </Section>
          )}

          {entry.notes ? (
            <Section title="📝 Notas">
              <span className="break-words">{entry.notes}</span>
            </Section>
          ) : null}
        </div>

        {/* Footer — always visible */}
        <div className="shrink-0 px-6 py-4 border-t border-textSecondary/10">
          {confirming ? (
            <div className="flex flex-col gap-2">
              <div className="text-sm font-semibold text-warning text-center">
                ¿Confirmar eliminación?
              </div>
              <div className="flex gap-3">
                <PrimaryButton
                  variant="outline"
                  className="w-full"
                  onClick={() => setConfirming(false)}
                >
                  Cancelar
                </PrimaryButton>
                <PrimaryButton
                  variant="accent"
                  className="w-full"
                  onClick={handleDelete}
                >
                  Sí, eliminar
                </PrimaryButton>
              </div>
            </div>
          ) : (
            <PrimaryButton
              variant="accent"
              className="w-full"
              onClick={() => setConfirming(true)}
            >
              Eliminar registro
            </PrimaryButton>
          )}
        </div>
      </div>
    </div>
  );
}
