"use client";

import clsx from "clsx";

const options = [
  { value: 2, emoji: "😞", label: "Bajito" },
  { value: 4, emoji: "😕", label: "Meh" },
  { value: 6, emoji: "🙂", label: "Ok" },
  { value: 8, emoji: "😄", label: "Bien" },
  { value: 10, emoji: "🤩", label: "Genial" },
];

interface MoodPickerProps {
  value: number;
  onChange: (value: number) => void;
}

export default function MoodPicker({ value, onChange }: MoodPickerProps) {
  return (
    <div className="grid grid-cols-5 gap-2">
      {options.map((o) => {
        const selected = value === o.value;
        return (
          <button
            key={o.value}
            type="button"
            onClick={() => onChange(o.value)}
            className={clsx(
              "flex flex-col items-center justify-center gap-1 rounded-3xl border px-2 py-3",
              "transition hover:brightness-105 active:scale-[0.99]",
              selected
                ? "border-primary bg-background shadow-soft"
                : "border-white/60 bg-surface",
            )}
          >
            <div className="text-2xl">{o.emoji}</div>
            <div className="text-[11px] font-bold text-textSecondary">
              {o.label}
            </div>
          </button>
        );
      })}
    </div>
  );
}
