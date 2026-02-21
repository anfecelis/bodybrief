"use client";

import clsx from "clsx";

interface NumberInputProps {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange: (value: number) => void;
  className?: string;
}

export default function NumberInput({
  value,
  min,
  max,
  step = 1,
  onChange,
  className,
}: NumberInputProps) {
  return (
    <input
      type="number"
      value={Number.isFinite(value) ? value : 0}
      min={min}
      max={max}
      step={step}
      onChange={(e) => onChange(Number(e.target.value))}
      className={clsx(
        "w-24 rounded-2xl border border-white/60 bg-surface px-3 py-2 text-sm font-bold text-textPrimary",
        "shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        className,
      )}
    />
  );
}
