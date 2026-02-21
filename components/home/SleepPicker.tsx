"use client";

import { useState } from "react";

import Range from "@components/ui/Range";
import ValuePickerModal from "@components/home/ValuePickerModal";

interface SleepValues {
  hours: number;
  quality: number;
}

interface SleepPickerProps {
  values: SleepValues;
  onChange: (values: SleepValues) => void;
}

type ActiveModal = "hours" | "quality" | null;

export default function SleepPicker({ values, onChange }: SleepPickerProps) {
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [pendingQuality, setPendingQuality] = useState(values.quality);

  function handleQualitySlider(v: number) {
    setPendingQuality(v);
    setActiveModal("quality");
  }

  return (
    <>
      <div className="rounded-2xl border border-textSecondary/10 bg-surface p-5">
        <div className="mb-5 flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-base lg:h-10 lg:w-10 lg:text-xl">💤</span>
          <span className="text-lg font-bold text-textPrimary lg:text-xl">Sueño 😴</span>
        </div>

        {/* Hours — clickable row */}
        <button
          type="button"
          onClick={() => setActiveModal("hours")}
          className="mb-5 w-full flex items-center justify-between rounded-xl bg-background px-4 py-3 transition hover:bg-primary/5"
        >
          <span className="text-xs font-medium text-textSecondary lg:text-sm">Agrega las horas que dormiste</span>
          <span className="text-2xl font-extrabold text-textPrimary">
            {values.hours > 0 ? values.hours : <span className="text-textSecondary text-base font-normal">—</span>}
          </span>
        </button>

        {/* Quality — slider stays, triggers modal on change */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-textSecondary lg:text-sm">Calidad</span>
            <span className="text-sm font-bold text-textPrimary">{values.quality}/10</span>
          </div>
          <Range
            value={values.quality}
            onChange={handleQualitySlider}
          />
          <div className="flex justify-between text-[10px] text-textSecondary">
            <span>Terrible</span>
            <span>Excelente</span>
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-blue-50 px-4 py-3 text-xs text-primary lg:text-sm">
          Consejo: Se recomienda dormir entre 7-9 horas para una óptima recuperación.
        </div>
      </div>

      {activeModal === "hours" && (
        <ValuePickerModal
          title="Horas de sueño"
          emoji="💤"
          value={values.hours}
          min={0}
          max={24}
          step={0.5}
          unit="h"
          minLabel="0 h"
          maxLabel="24 h"
          onConfirm={(v) => onChange({ ...values, hours: v })}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === "quality" && (
        <ValuePickerModal
          title="Calidad de sueño"
          emoji="😴"
          value={pendingQuality}
          min={0}
          max={10}
          step={1}
          unit="/10"
          minLabel="Terrible"
          maxLabel="Excelente"
          onConfirm={(v) => onChange({ ...values, quality: v })}
          onClose={() => setActiveModal(null)}
        />
      )}
    </>
  );
}

export type { SleepValues };
