"use client";

import { useMemo } from "react";

import type { Entry } from "@app-types/symptoms";
import { computeReportStats } from "@lib/reportStats";
import { formatIsoDate } from "@lib/dates";

interface ReportSummaryProps {
  entries: Entry[];
}

function StatCard({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
  return (
    <div className="rounded-xl border border-textSecondary/10 bg-background px-4 py-3 print:border-gray-300">
      <div className="text-xs font-semibold uppercase tracking-wide text-textSecondary print:text-gray-500">
        {label}
      </div>
      <div className="mt-1 text-2xl font-extrabold text-textPrimary print:text-black">{value}</div>
      {sub && <div className="text-xs text-textSecondary print:text-gray-500">{sub}</div>}
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-3 text-base font-bold text-textPrimary border-b border-textSecondary/10 pb-2 print:border-gray-300 print:text-black">
      {children}
    </h2>
  );
}

function AlertBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-700 print:border print:border-red-300">
      {children}
    </span>
  );
}

export default function ReportSummary({ entries }: ReportSummaryProps) {
  const stats = useMemo(() => computeReportStats(entries), [entries]);

  if (stats.totalEntries === 0) {
    return (
      <div className="rounded-2xl border border-textSecondary/10 bg-surface p-6 text-center text-textSecondary">
        No hay registros aún. Comienza a registrar tu día desde el inicio.
      </div>
    );
  }

  const fromLabel = stats.dateRange ? formatIsoDate(stats.dateRange.from as `${number}-${number}-${number}`) : "";
  const toLabel = stats.dateRange ? formatIsoDate(stats.dateRange.to as `${number}-${number}-${number}`) : "";

  return (
    <div className="space-y-8 print:space-y-6">
      {/* Report header */}
      <div className="rounded-2xl border border-textSecondary/10 bg-surface p-6 print:border-gray-300">
        <div className="text-xl font-extrabold text-textPrimary print:text-black">
          Reporte de Salud — BodyBrief
        </div>
        <div className="mt-1 text-sm text-textSecondary print:text-gray-500">
          Generado el {new Date().toLocaleDateString("es-CO", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </div>
        <div className="mt-3 flex flex-wrap gap-4 text-sm">
          <span className="text-textSecondary">
            Período: <strong className="text-textPrimary print:text-black">{fromLabel} → {toLabel}</strong>
          </span>
          <span className="text-textSecondary">
            Total de registros: <strong className="text-textPrimary print:text-black">{stats.totalEntries}</strong>
          </span>
        </div>
      </div>

      {/* Mood */}
      <div className="rounded-2xl border border-textSecondary/10 bg-surface p-6 print:border-gray-300">
        <SectionTitle>😄 Estado de ánimo</SectionTitle>
        {stats.dominantMood && (
          <div className="mb-4 flex items-center gap-3">
            <span className="text-3xl">{stats.dominantMood.emoji}</span>
            <div>
              <div className="text-sm font-semibold text-textPrimary print:text-black">
                Humor predominante: {stats.dominantMood.label}
              </div>
              <div className="text-xs text-textSecondary print:text-gray-500">
                {stats.dominantMood.count} de {stats.totalEntries} días
              </div>
            </div>
          </div>
        )}
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-textSecondary/10 print:border-gray-300">
              <th className="py-2 text-left text-xs font-semibold uppercase tracking-wide text-textSecondary print:text-gray-500">Humor</th>
              <th className="py-2 text-right text-xs font-semibold uppercase tracking-wide text-textSecondary print:text-gray-500">Días</th>
              <th className="py-2 text-right text-xs font-semibold uppercase tracking-wide text-textSecondary print:text-gray-500">%</th>
            </tr>
          </thead>
          <tbody>
            {stats.moodDistribution.map((m) => (
              <tr key={m.label} className="border-b border-textSecondary/5 print:border-gray-200">
                <td className="py-2 text-textPrimary print:text-black">{m.emoji} {m.label}</td>
                <td className="py-2 text-right font-semibold text-textPrimary print:text-black">{m.count}</td>
                <td className="py-2 text-right text-textSecondary print:text-gray-500">
                  {Math.round((m.count / stats.totalEntries) * 100)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Sleep */}
      <div className="rounded-2xl border border-textSecondary/10 bg-surface p-6 print:border-gray-300">
        <SectionTitle>😴 Sueño</SectionTitle>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <StatCard label="Promedio horas" value={`${stats.sleep.avgHours}h`} />
          <StatCard label="Calidad promedio" value={`${stats.sleep.avgQuality}/10`} />
          <StatCard
            label="Días con poco sueño"
            value={stats.sleep.lowSleepDays}
            sub="< 6 horas"
          />
        </div>
        {stats.sleep.lowSleepDays > 0 && (
          <div className="mt-3">
            <AlertBadge>⚠ {stats.sleep.lowSleepDays} día(s) con menos de 6h de sueño</AlertBadge>
          </div>
        )}
      </div>

      {/* Symptoms */}
      <div className="rounded-2xl border border-textSecondary/10 bg-surface p-6 print:border-gray-300">
        <SectionTitle>🩺 Síntomas</SectionTitle>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <StatCard label="Energía promedio" value={`${stats.symptoms.avgEnergy}/10`} />
          <StatCard label="Dolor promedio" value={`${stats.symptoms.avgPain}/10`} />
          <StatCard
            label="Días con dolor alto"
            value={stats.symptoms.highPainDays}
            sub="> 5/10"
          />
        </div>
        {stats.symptoms.highPainDays > 0 && (
          <div className="mt-3">
            <AlertBadge>⚠ {stats.symptoms.highPainDays} día(s) con dolor superior a 5/10</AlertBadge>
          </div>
        )}
      </div>

      {/* Habits */}
      {stats.habits.length > 0 && (
        <div className="rounded-2xl border border-textSecondary/10 bg-surface p-6 print:border-gray-300">
          <SectionTitle>🏃 Hábitos</SectionTitle>
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-textSecondary/10 print:border-gray-300">
                <th className="py-2 text-left text-xs font-semibold uppercase tracking-wide text-textSecondary print:text-gray-500">Hábito</th>
                <th className="py-2 text-right text-xs font-semibold uppercase tracking-wide text-textSecondary print:text-gray-500">Días activos</th>
                <th className="py-2 text-right text-xs font-semibold uppercase tracking-wide text-textSecondary print:text-gray-500">Detalle</th>
              </tr>
            </thead>
            <tbody>
              {stats.habits.map((h) => (
                <tr key={h.key} className="border-b border-textSecondary/5 print:border-gray-200">
                  <td className="py-2 text-textPrimary print:text-black">
                    {h.emoji} {h.label}
                  </td>
                  <td className="py-2 text-right font-semibold text-textPrimary print:text-black">
                    {h.activeDays}/{h.totalDays}
                  </td>
                  <td className="py-2 text-right text-textSecondary print:text-gray-500">
                    {h.type === "boolean"
                      ? `${Math.round((h.activeDays / h.totalDays) * 100)}% de los días`
                      : `Total: ${h.total} ${h.unit ?? ""} · Prom: ${h.avgPerDay} ${h.unit ?? ""}/día`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Notes */}
      {stats.notes.length > 0 && (
        <div className="rounded-2xl border border-textSecondary/10 bg-surface p-6 print:border-gray-300">
          <SectionTitle>📝 Notas</SectionTitle>
          <ul className="space-y-3">
            {stats.notes.map((n, i) => (
              <li key={i} className="flex gap-3 border-b border-textSecondary/5 pb-3 last:border-0 last:pb-0 print:border-gray-200">
                <span className="shrink-0 text-xs font-semibold text-textSecondary print:text-gray-500 pt-0.5 w-28">
                  {formatIsoDate(n.date as `${number}-${number}-${number}`)}
                </span>
                <span className="text-sm text-textPrimary print:text-black">{n.text}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
