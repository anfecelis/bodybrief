"use client";

import { useState } from "react";

import Range from "@components/ui/Range";
import ValuePickerModal from "@components/home/ValuePickerModal";

interface SymptomsValues {
  energy: number;
  pain: number;
}

interface SymptomsPickerProps {
  values: SymptomsValues;
  onChange: (values: SymptomsValues) => void;
}

type ActiveModal = "energy" | "pain" | null;

export default function SymptomsPicker({ values, onChange }: SymptomsPickerProps) {
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [pendingEnergy, setPendingEnergy] = useState(values.energy);
  const [pendingPain, setPendingPain] = useState(values.pain);

  function handleEnergySlider(v: number) {
    setPendingEnergy(v);
    setActiveModal("energy");
  }

  function handlePainSlider(v: number) {
    setPendingPain(v);
    setActiveModal("pain");
  }

  return (
    <>
      <div className="rounded-2xl border border-textSecondary/10 bg-surface p-5">
        <div className="mb-5 flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-100 text-base lg:h-10 lg:w-10 lg:text-xl">🩺</span>
          <span className="text-lg font-bold text-textPrimary lg:text-xl">Síntomas</span>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-sm font-medium text-textPrimary lg:text-base">
                <span className="text-yellow-500">⚡</span> Energía
              </span>
              <span className="text-sm font-bold text-textPrimary lg:text-base">{values.energy}/10</span>
            </div>
            <Range
              value={values.energy}
              onChange={handleEnergySlider}
            />
            <div className="flex justify-between text-[10px] text-textSecondary">
              <span>Bajo</span>
              <span>Alto</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-sm font-medium text-textPrimary lg:text-base">
                <span className="text-red-500">🩹</span> Dolor
              </span>
              <span className="text-sm font-bold text-textPrimary lg:text-base">{values.pain}/10</span>
            </div>
            <Range
              value={values.pain}
              onChange={handlePainSlider}
            />
            <div className="flex justify-between text-[10px] text-textSecondary">
              <span>Sin dolor</span>
              <span>Dolor severo</span>
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-xs text-amber-700 lg:text-sm">
          Resumen: Registra tus síntomas diariamente para un mejor seguimiento de tu salud.
        </div>
      </div>

      {activeModal === "energy" && (
        <ValuePickerModal
          title="Nivel de Energía"
          emoji="⚡"
          value={pendingEnergy}
          min={0}
          max={10}
          step={1}
          unit="/10"
          minLabel="Bajo"
          maxLabel="Alto"
          onConfirm={(v) => onChange({ ...values, energy: v })}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === "pain" && (
        <ValuePickerModal
          title="Nivel de Dolor"
          emoji="🩹"
          value={pendingPain}
          min={0}
          max={10}
          step={1}
          unit="/10"
          minLabel="Sin dolor"
          maxLabel="Dolor severo"
          onConfirm={(v) => onChange({ ...values, pain: v })}
          onClose={() => setActiveModal(null)}
        />
      )}
    </>
  );
}

export type { SymptomsValues };
