"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

import type { HabitValue } from "@app-types/symptoms";

import useEntries from "@hooks/useEntries";
import { todayIsoDate, formatTodayLong } from "@lib/dates";

import PrimaryButton from "@components/ui/PrimaryButton";
import MoodPicker, { type MoodId } from "@components/home/MoodPicker";
import { moods } from "@lib/moods";
import HabitsPicker from "@components/home/HabitsPicker";
import SleepPicker, { type SleepValues } from "@components/home/SleepPicker";
import SymptomsPicker, { type SymptomsValues } from "@components/home/SymptomsPicker";
import { defaultHabitValues } from "@mock/habits";

export default function HomeHero() {
  const [mood, setMood] = useState<MoodId | null>(null);
  const [pendingMood, setPendingMood] = useState<MoodId | null>(null);
  const [habitValues, setHabitValues] = useState<Record<string, HabitValue>>(defaultHabitValues);
  const [sleep, setSleep] = useState<SleepValues>({ hours: 0, quality: 0 });
  const [symptoms, setSymptoms] = useState<SymptomsValues>({ energy: 5, pain: 0 });
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const { upsert } = useEntries();

  const currentDay = useRef(todayIsoDate());

  useEffect(() => {
    const interval = setInterval(() => {
      const today = todayIsoDate();
      if (today !== currentDay.current) {
        currentDay.current = today;
        setMood(null);
        setHabitValues(defaultHabitValues);
        setSleep({ hours: 0, quality: 0 });
        setSymptoms({ energy: 5, pain: 0 });
        setNotes("");
      }
    }, 60_000);
    return () => clearInterval(interval);
  }, []);

  function showToast(type: "success" | "error", message: string) {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  }

  async function handleConfirmMood(confirmedMood: MoodId) {
    setMood(confirmedMood);
    setPendingMood(null);
    const moodValue = moods.findIndex((m) => m.id === confirmedMood) * 2.5;
    try {
      await upsert({
        date: todayIsoDate(),
        sleepHours: sleep.hours,
        sleepQuality: sleep.quality,
        energy: symptoms.energy,
        pain: symptoms.pain,
        mood: moodValue,
        notes,
        habits: habitValues,
      });
      showToast("success", "✅ Estado de humor guardado");
    } catch {
      showToast("error", "❌ No se pudo guardar. Inténtalo de nuevo.");
    }
  }

  async function handleAddNote() {
    if (!notes.trim()) return;
    setSaving(true);
    try {
      const moodValue = mood !== null ? moods.findIndex((m) => m.id === mood) * 2.5 : 5;
      await upsert({
        date: todayIsoDate(),
        sleepHours: sleep.hours,
        sleepQuality: sleep.quality,
        energy: symptoms.energy,
        pain: symptoms.pain,
        mood: moodValue,
        notes,
        habits: habitValues,
      });
      setNotes("");
      showToast("success", "\u2705 Nota guardada");
    } catch {
      showToast("error", "\u274C No se pudo guardar. Int\u00e9ntalo de nuevo.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-12 mt-6">
      {toast && (
        <div
          className={`rounded-2xl px-4 py-3 text-sm font-semibold transition-all ${
            toast.type === "success"
              ? "bg-secondary/10 text-secondary"
              : "bg-warning/10 text-warning"
          }`}
        >
          {toast.message}
        </div>
      )}

      <div className="rounded-2xl bg-primary/5 p-6">
        <div className="mb-8 space-y-1">
          <div className="text-sm text-textSecondary capitalize mb-6">{formatTodayLong()}</div>
          <div className="text-2xl font-bold text-textPrimary">Hola! Platzinauta \uD83D\uDC4B</div>
          <p className="text-sm text-textSecondary mb-2">
            Bienvenido a tu diario de gestión de salud, estado de ánimo y hábitos
          </p>
        </div>
        <MoodPicker value={mood} onChange={setPendingMood} />

        {pendingMood !== null && (() => {
          const selected = moods.find((m) => m.id === pendingMood)!;
          return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
              <div className="mx-4 w-full max-w-sm rounded-3xl bg-surface p-6 shadow-xl">
                <div className="mb-4 text-center">
                  <div className="text-5xl mb-3">{selected.emoji}</div>
                  <p className="text-base font-semibold text-textPrimary">
                    ¿Registrar <span className={selected.text}>{selected.label}</span> como tu estado de hoy?
                  </p>
                </div>
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setPendingMood(null)}
                    className="flex-1 rounded-2xl border border-textSecondary/20 py-3 text-sm font-semibold text-textSecondary transition hover:bg-textSecondary/10"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={() => void handleConfirmMood(pendingMood)}
                    className={`flex-1 rounded-2xl py-3 text-sm font-semibold text-white transition ${selected.btnBg} hover:opacity-90`}
                  >
                    Confirmar
                  </button>
                </div>
              </div>
            </div>
          );
        })()}
      </div>

      <HabitsPicker values={habitValues} onChange={setHabitValues} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SleepPicker values={sleep} onChange={setSleep} />
        <SymptomsPicker values={symptoms} onChange={setSymptoms} />
      </div>

      <div className="space-y-3">
        <div className="text-sm font-semibold text-textPrimary">Notas</div>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="min-h-24 w-full resize-none rounded-xl border border-textSecondary/20 bg-surface p-4 text-sm text-textPrimary placeholder:text-textSecondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          placeholder="Tomé demasiado café hoy y me dolió la cabeza..."
        />
        <div className="flex justify-end">
          <PrimaryButton
            onClick={handleAddNote}
            disabled={!notes.trim() || saving}
            className="px-6 lg:px-8 lg:py-3 lg:text-base"
          >
            {saving ? "Guardando..." : "Agregar Nota"}
          </PrimaryButton>
        </div>
      </div>

      <div className="flex justify-center pt-4">
        <Link href="/reporte" className="text-sm text-textSecondary underline hover:text-primary transition">
          Ver reporte
        </Link>
      </div>
    </div>
  );
}
