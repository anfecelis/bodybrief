"use client";

import { useState } from "react";

import type { Entry } from "@app-types/symptoms";

import Card from "@components/ui/Card";

import useEntries from "@hooks/useEntries";
import { formatIsoDate } from "@lib/dates";
import { moods } from "@lib/moods";
import { habitDefinitions } from "@mock/habits";

import EntryDetailModal from "@components/entries/EntryDetailModal";

export default function EntryList() {
  const { entries, loading, error, remove } = useEntries();
  const [selected, setSelected] = useState<Entry | null>(null);

  if (loading) {
    return (
      <Card>
        <div className="text-textSecondary">Cargando...</div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="border-warning bg-warning/10">
        <div className="font-extrabold">Algo pasó 😅</div>
        <div className="text-sm text-textSecondary">{error}</div>
      </Card>
    );
  }

  if (entries.length === 0) {
    return (
      <Card>
        <div className="text-textSecondary">Aún no tienes registros.</div>
      </Card>
    );
  }

  return (
    <>
      <div className="space-y-3">
        {entries.map((e) => (
          <button
            key={e.id}
            type="button"
            onClick={() => setSelected(e)}
            className="w-full text-left"
          >
            <Card className="overflow-hidden transition hover:ring-1 hover:ring-primary/30 cursor-pointer">
              <div className="min-w-0 space-y-1">
                <div className="text-sm font-extrabold">
                  {formatIsoDate(e.date)}
                </div>
                <div className="text-xs text-textSecondary break-words">
                  {(() => {
                    const moodIndex = Math.round(e.mood / 2.5);
                    const moodEntry = moods[Math.min(moodIndex, moods.length - 1)];
                    const moodLabel = moodEntry ? `${moodEntry.emoji} ${moodEntry.label}` : `${e.mood}/10`;
                    return `Sueño ${e.sleepHours}h · Calidad ${e.sleepQuality}/10 · Energía ${e.energy}/10 · Dolor ${e.pain}/10 · ${moodLabel}`;
                  })()}
                </div>
                {Object.keys(e.habits ?? {}).length > 0 && (
                  <div className="text-xs text-textSecondary break-words">
                    {habitDefinitions
                      .filter((h) => {
                        const v = e.habits[h.key];
                        return h.type === "boolean" ? v === true : typeof v === "number" && v > 0;
                      })
                      .map((h) => {
                        const v = e.habits[h.key];
                        return h.type === "boolean"
                          ? `${h.emoji ?? ""} ${h.label}`
                          : `${h.emoji ?? ""} ${v} ${h.unit ?? h.label}`;
                      })
                      .join(" · ")}
                  </div>
                )}
                {e.notes ? (
                  <div className="text-sm text-textSecondary break-words">{e.notes}</div>
                ) : null}
              </div>
            </Card>
          </button>
        ))}
      </div>

      {selected && (
        <EntryDetailModal
          entry={selected}
          onDelete={(id) => void remove(id)}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
}
