"use client";

import { moods, type MoodId } from "@lib/moods";

export { moods, type MoodId } from "@lib/moods";

interface MoodPickerProps {
  value: MoodId | null;
  onChange: (id: MoodId) => void;
}

export default function MoodPicker({ value, onChange }: MoodPickerProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="text-sm font-semibold text-textPrimary mb-2 lg:text-base">
        ¿Cómo te sientes hoy?
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {moods.map(({ id, label, emoji, bg, ring, text }) => {
          const isSelected = value === id;
          return (
            <button
              key={id}
              onClick={() => onChange(id)}
              className={[
                "flex flex-col items-center justify-center gap-2 rounded-2xl px-3 py-4 text-sm font-medium transition lg:gap-3 lg:py-6",
                "border-2",
                isSelected
                  ? `${bg} ${ring.replace("ring-", "border-")} ${text}`
                  : "border-transparent bg-background text-textSecondary hover:border-textSecondary/20 hover:text-textPrimary",
              ].join(" ")}
            >
              <span className="text-3xl lg:text-5xl">{emoji}</span>
              <span className="text-xs lg:text-sm">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
