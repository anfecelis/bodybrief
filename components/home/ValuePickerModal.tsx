"use client";

import { useEffect, useState } from "react";

import Range from "@components/ui/Range";
import PrimaryButton from "@components/ui/PrimaryButton";

interface ValuePickerModalProps {
  title: string;
  emoji: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  minLabel?: string;
  maxLabel?: string;
  onConfirm: (value: number) => void;
  onClose: () => void;
}

export default function ValuePickerModal({
  title,
  emoji,
  value: initialValue,
  min = 0,
  max = 10,
  step = 1,
  unit,
  minLabel,
  maxLabel,
  onConfirm,
  onClose,
}: ValuePickerModalProps) {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  function increment() {
    setValue((v) => Math.min(max, v + step));
  }

  function decrement() {
    setValue((v) => Math.max(min, v - step));
  }

  function handleConfirm() {
    onConfirm(value);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-2xl bg-surface p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-5 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-background text-2xl">
              {emoji}
            </span>
            <div>
              <div className="text-base font-bold text-textPrimary">{title}</div>
              <div className="text-sm text-textSecondary">
                {value}{unit ? ` ${unit}` : ""}
              </div>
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

        {/* Counter */}
        <div className="mb-5 flex items-center justify-between gap-4 rounded-xl bg-background px-4 py-3">
          <button
            type="button"
            onClick={decrement}
            disabled={value <= min}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-xl font-bold text-textPrimary shadow-soft transition hover:bg-primary/10 disabled:opacity-30"
          >
            −
          </button>
          <div className="text-center">
            <span className="text-3xl font-extrabold text-textPrimary">{value}</span>
            {unit && <span className="ml-1.5 text-sm text-textSecondary">{unit}</span>}
          </div>
          <button
            type="button"
            onClick={increment}
            disabled={value >= max}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-xl font-bold text-textPrimary shadow-soft transition hover:bg-primary/10 disabled:opacity-30"
          >
            +
          </button>
        </div>

        {/* Slider */}
        <div className="mb-6 space-y-2">
          <Range value={value} min={min} max={max} step={step} onChange={setValue} />
          {(minLabel || maxLabel) && (
            <div className="flex justify-between text-[10px] text-textSecondary">
              <span>{minLabel ?? ""}</span>
              <span>{maxLabel ?? ""}</span>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <PrimaryButton variant="outline" className="w-full" onClick={onClose}>
            Cancelar
          </PrimaryButton>
          <PrimaryButton className="w-full" onClick={handleConfirm}>
            Agregar al registro
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}
