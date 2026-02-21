"use client";

import { useEffect, useState } from "react";

import type { HabitDefinition, HabitValue } from "@app-types/symptoms";

import PrimaryButton from "@components/ui/PrimaryButton";

interface HabitModalProps {
  habit: HabitDefinition;
  currentValue: HabitValue;
  onConfirm: (value: HabitValue) => void;
  onClose: () => void;
}

export default function HabitModal({ habit, currentValue, onConfirm, onClose }: HabitModalProps) {
  const [value, setValue] = useState<HabitValue>(currentValue);

  useEffect(() => {
    setValue(currentValue);
  }, [currentValue]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const numValue = typeof value === "number" ? value : 0;
  const boolValue = typeof value === "boolean" ? value : false;

  function increment() {
    const next = numValue + 1;
    setValue(habit.max !== undefined ? Math.min(next, habit.max) : next);
  }

  function decrement() {
    setValue(Math.max(0, numValue - 1));
  }

  function handleConfirm() {
    onConfirm(value);
    onClose();
  }

  const displaySummary =
    habit.type === "boolean"
      ? boolValue
        ? `Sí — ${habit.label}`
        : `No — ${habit.label}`
      : numValue === 0
        ? `Sin ${habit.label.toLowerCase()}`
        : `${numValue} ${habit.unit ?? ""}`.trim();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-2xl bg-surface p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-background text-2xl">
              {habit.emoji ?? "✨"}
            </span>
            <div>
              <div className="text-base font-bold text-textPrimary">{habit.label}</div>
              <div className="text-sm text-textSecondary">{displaySummary}</div>
            </div>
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

        {habit.type === "boolean" ? (
          <div className="mb-6 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setValue(true)}
              className={[
                "rounded-xl border-2 py-3 text-sm font-semibold transition",
                boolValue
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-transparent bg-background text-textSecondary hover:border-textSecondary/20",
              ].join(" ")}
            >
              Sí
            </button>
            <button
              type="button"
              onClick={() => setValue(false)}
              className={[
                "rounded-xl border-2 py-3 text-sm font-semibold transition",
                !boolValue
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-transparent bg-background text-textSecondary hover:border-textSecondary/20",
              ].join(" ")}
            >
              No
            </button>
          </div>
        ) : (
          <div className="mb-6">
            <div className="text-sm font-medium text-textSecondary mb-3">
              ¿Cuánto{habit.unit ? ` (${habit.unit})` : ""}?
            </div>
            <div className="flex items-center justify-between gap-4 rounded-xl bg-background px-4 py-3">
              <button
                type="button"
                onClick={decrement}
                disabled={numValue <= 0}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-xl font-bold text-textPrimary shadow-soft transition hover:bg-primary/10 disabled:opacity-30"
              >
                −
              </button>
              <div className="text-center">
                <span className="text-3xl font-extrabold text-textPrimary">{numValue}</span>
                {habit.unit && (
                  <span className="ml-1.5 text-sm text-textSecondary">{habit.unit}</span>
                )}
              </div>
              <button
                type="button"
                onClick={increment}
                disabled={habit.max !== undefined && numValue >= habit.max}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-xl font-bold text-textPrimary shadow-soft transition hover:bg-primary/10 disabled:opacity-30"
              >
                +
              </button>
            </div>
          </div>
        )}

        <div className="flex gap-3">
          <PrimaryButton
            variant="outline"
            className="w-full"
            onClick={onClose}
          >
            Cancelar
          </PrimaryButton>
          <PrimaryButton
            className="w-full"
            onClick={handleConfirm}
          >
            Agregar al registro
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}
