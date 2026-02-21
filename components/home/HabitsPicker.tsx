"use client";

import { useState } from "react";

import type { HabitDefinition, HabitValue } from "@app-types/symptoms";

import { habitDefinitions } from "@mock/habits";

import HabitModal from "@components/home/HabitModal";

interface HabitsPickerProps {
  values: Record<string, HabitValue>;
  onChange: (values: Record<string, HabitValue>) => void;
}

export default function HabitsPicker({ values, onChange }: HabitsPickerProps) {
  const [activeHabit, setActiveHabit] = useState<HabitDefinition | null>(null);

  function handleConfirm(value: HabitValue) {
    if (!activeHabit) return;
    onChange({ ...values, [activeHabit.key]: value });
  }

  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="text-lg font-bold text-textPrimary lg:text-xl">Hábitos</div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {habitDefinitions.map((h) => {
            const current = values[h.key];
            const isActive =
              h.type === "boolean"
                ? (current as boolean)
                : typeof current === "number" && current > 0;

            return (
              <button
                key={h.key}
                type="button"
                onClick={() => setActiveHabit(h)}
                className={[
                  "flex items-center gap-3 rounded-xl border-2 px-4 py-3 text-left transition lg:px-5 lg:py-4",
                  isActive
                    ? "border-primary/30 bg-primary/5"
                    : "border-transparent bg-surface hover:border-textSecondary/10",
                ].join(" ")}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background text-lg lg:h-12 lg:w-12 lg:text-2xl">
                  {h.emoji ?? "✨"}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-textPrimary lg:text-base">{h.label}</div>
                  {isActive && (
                    <div className="text-xs text-primary lg:text-sm">
                      {h.type === "boolean"
                        ? "Sí"
                        : `${current as number} ${h.unit ?? ""}`.trim()}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {activeHabit && (
        <HabitModal
          habit={activeHabit}
          currentValue={values[activeHabit.key]}
          onConfirm={handleConfirm}
          onClose={() => setActiveHabit(null)}
        />
      )}
    </>
  );
}
