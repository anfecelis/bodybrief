"use client";

import { useMemo, useState } from "react";

import type { HabitValue, IsoDate, NewEntryInput } from "@app-types/symptoms";

import { habitDefinitions } from "@mock/habits";
import { clamp } from "@lib/numbers";

import Card from "@components/ui/Card";
import FieldLabel from "@components/ui/FieldLabel";
import NumberInput from "@components/ui/NumberInput";
import PrimaryButton from "@components/ui/PrimaryButton";
import Range from "@components/ui/Range";
import MoodPicker from "@components/entries/MoodPicker";

interface EntryFormProps {
  date: IsoDate;
  onSave: (input: NewEntryInput) => Promise<void>;
  saving?: boolean;
}

export default function EntryForm({ date, onSave, saving }: EntryFormProps) {
  const [sleepHours, setSleepHours] = useState(7);
  const [sleepQuality, setSleepQuality] = useState(7);
  const [energy, setEnergy] = useState(6);
  const [pain, setPain] = useState(2);
  const [mood, setMood] = useState(8);
  const [notes, setNotes] = useState("");

  const [habitValues, setHabitValues] = useState<Record<string, HabitValue>>({
    caffeine: 0,
    alcohol: 0,
    exerciseMinutes: 0,
    waterCups: 0,
    medicationTaken: false,
    screenMinutesNight: 0,
    napMinutes: 0,
    readingMinutes: 0,
    meditationMinutes: 0,
    stress: 0,
    cycle: false,
    sick: false,
  });

  const canSave = useMemo(() => {
    return sleepHours > 0 && sleepQuality >= 0 && sleepQuality <= 10;
  }, [sleepHours, sleepQuality]);

  async function handleSave() {
    if (!canSave) return;

    const input: NewEntryInput = {
      date,
      sleepHours: clamp(sleepHours, 0, 24),
      sleepQuality: clamp(sleepQuality, 0, 10),
      energy: clamp(energy, 0, 10),
      pain: clamp(pain, 0, 10),
      mood: clamp(mood, 0, 10),
      notes,
      habits: habitValues,
    };

    await onSave(input);
  }

  return (
    <div className="space-y-4">
      <Card>
        <div className="space-y-5">
          <div className="text-lg font-extrabold">Sueño 😴</div>

          <div className="space-y-2">
            <FieldLabel
              title="Horas de sueño"
              hint="Número aproximado de horas."
              right={
                <NumberInput
                  value={sleepHours}
                  min={0}
                  max={24}
                  step={0.5}
                  onChange={setSleepHours}
                />
              }
            />
          </div>

          <div className="space-y-2">
            <FieldLabel
              title="Calidad"
              hint="0 = terrible, 10 = excelente"
              right={<div className="text-sm font-extrabold">{sleepQuality}/10</div>}
            />
            <Range value={sleepQuality} onChange={setSleepQuality} />
          </div>
        </div>
      </Card>

      <Card>
        <div className="space-y-5">
          <div className="text-lg font-extrabold">Síntomas</div>

          <div className="space-y-2">
            <FieldLabel
              title="Energía ⚡"
              hint="0 = agotado, 10 = al 100%"
              right={<div className="text-sm font-extrabold">{energy}/10</div>}
            />
            <Range value={energy} onChange={setEnergy} />
          </div>

          <div className="space-y-2">
            <FieldLabel
              title="Dolor 🩹"
              hint="0 = nada, 10 = muy fuerte"
              right={<div className="text-sm font-extrabold">{pain}/10</div>}
            />
            <Range value={pain} onChange={setPain} />
          </div>

          <div className="space-y-2">
            <FieldLabel title="Humor" hint="Elige un emoji" />
            <MoodPicker value={mood} onChange={setMood} />
          </div>
        </div>
      </Card>

      <Card>
        <div className="space-y-4">
          <div className="text-lg font-extrabold">Hábitos</div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {habitDefinitions.map((h) => {
              const current = habitValues[h.key];
              return (
                <div key={h.key} className="rounded-3xl bg-background p-3">
                  <div className="text-sm font-extrabold">{h.emoji ? `${h.emoji} ` : ""}{h.label}</div>
                  <div className="mt-2">
                    {h.type === "boolean" ? (
                      <button
                        type="button"
                        onClick={() =>
                          setHabitValues((prev) => ({
                            ...prev,
                            [h.key]: !(prev[h.key] as boolean),
                          }))
                        }
                        className={
                          (current as boolean)
                            ? "rounded-2xl bg-accent px-4 py-2 text-sm font-extrabold text-textPrimary shadow-soft transition"
                            : "rounded-2xl bg-surface px-4 py-2 text-sm font-extrabold text-textSecondary shadow-soft transition"
                        }
                      >
                        {(current as boolean) ? "Sí" : "No"}
                      </button>
                    ) : (
                      <div className="flex items-center gap-2">
                        <NumberInput
                          value={typeof current === "number" ? current : 0}
                          min={0}
                          step={1}
                          onChange={(v) =>
                            setHabitValues((prev) => ({ ...prev, [h.key]: v }))
                          }
                        />
                        {h.unit ? (
                          <div className="text-xs font-bold text-textSecondary">
                            {h.unit}
                          </div>
                        ) : null}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      <Card>
        <div className="space-y-3">
          <FieldLabel title="Notas" hint="¿Algo importante hoy?" />
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="min-h-24 w-full resize-none rounded-3xl border border-white/60 bg-surface p-3 text-sm shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            placeholder="Ej: tomé café tarde, me dolió más al final del día..."
          />
        </div>
      </Card>

      <div className="flex flex-col gap-2 sm:flex-row">
        <PrimaryButton
          onClick={handleSave}
          disabled={!canSave || saving}
          className="w-full sm:w-auto"
        >
          {saving ? "Guardando..." : "Guardar"}
        </PrimaryButton>

        <PrimaryButton
          type="button"
          variant="secondary"
          className="w-full sm:w-auto"
          onClick={() => setNotes("")}
        >
          Limpiar notas
        </PrimaryButton>
      </div>
    </div>
  );
}
