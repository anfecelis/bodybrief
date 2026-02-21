"use client";

import { useMemo } from "react";

import type { Entry } from "@app-types/symptoms";
import { computeSymptomsInsights, type Correlation } from "@lib/reportStats";

interface SymptomsInsightsProps {
  entries: Entry[];
}

function InsightCard({ children, alert }: { children: React.ReactNode; alert?: boolean }) {
  return (
    <div
      className={[
        "rounded-2xl border p-5",
        alert
          ? "border-red-200 bg-red-50"
          : "border-textSecondary/10 bg-surface",
      ].join(" ")}
    >
      {children}
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-4 text-base font-bold text-textPrimary">{children}</h2>
  );
}

function TrendArrow({ direction }: { direction: "up" | "down" | "stable" }) {
  if (direction === "up") return <span className="text-red-500 text-xl font-bold">↑</span>;
  if (direction === "down") return <span className="text-green-500 text-xl font-bold">↓</span>;
  return <span className="text-textSecondary text-xl font-bold">→</span>;
}

function CorrelationRow({ corr, invertedGood }: { corr: Correlation; invertedGood?: boolean }) {
  const metIsBetter = corr.conditionMet.avgPain < corr.conditionNotMet.avgPain;
  const diff = Math.abs(
    Math.round((corr.conditionMet.avgPain - corr.conditionNotMet.avgPain) * 10) / 10,
  );

  return (
    <div className="space-y-2">
      <div className="text-xs font-semibold uppercase tracking-wide text-textSecondary">
        {corr.conditionLabel}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-background px-3 py-2">
          <div className="text-[10px] text-textSecondary mb-0.5">Cuando aplica</div>
          <div className="text-lg font-extrabold text-textPrimary">
            {corr.conditionMet.avgPain}
            <span className="text-xs font-normal text-textSecondary">/10</span>
          </div>
          <div className="text-[10px] text-textSecondary">{corr.conditionMet.days} días</div>
        </div>
        <div className="rounded-xl bg-background px-3 py-2">
          <div className="text-[10px] text-textSecondary mb-0.5">Cuando no aplica</div>
          <div className="text-lg font-extrabold text-textPrimary">
            {corr.conditionNotMet.avgPain}
            <span className="text-xs font-normal text-textSecondary">/10</span>
          </div>
          <div className="text-[10px] text-textSecondary">{corr.conditionNotMet.days} días</div>
        </div>
      </div>
      {diff >= 0.5 && (
        <div
          className={[
            "text-xs font-medium px-3 py-1.5 rounded-lg",
            (invertedGood ? !metIsBetter : metIsBetter)
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700",
          ].join(" ")}
        >
          {(invertedGood ? !metIsBetter : metIsBetter)
            ? `✓ Diferencia de ${diff} puntos menos de dolor`
            : `⚠ Diferencia de ${diff} puntos más de dolor`}
        </div>
      )}
    </div>
  );
}

export default function SymptomsInsights({ entries }: SymptomsInsightsProps) {
  const ins = useMemo(() => computeSymptomsInsights(entries), [entries]);

  if (ins.totalEntries === 0) {
    return (
      <div className="rounded-2xl border border-textSecondary/10 bg-surface p-6 text-center text-sm text-textSecondary">
        Aún no hay registros suficientes. Comienza a registrar tus síntomas diariamente para ver tus insights.
      </div>
    );
  }

  const { painTrend, highPainStreak, noPainStreak, painAlert, correlations, energyDistribution, sickDays, totalEntries } = ins;

  const energyTotal = energyDistribution.low + energyDistribution.mid + energyDistribution.high;
  const energyPct = (n: number) => energyTotal > 0 ? Math.round((n / energyTotal) * 100) : 0;

  return (
    <div className="space-y-6">

      {/* Pain trend + streaks */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {painTrend && (
          <InsightCard alert={painAlert}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-textSecondary mb-1">
                  Dolor — últimos 7 días
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-textPrimary">
                    {painTrend.current7dAvg}
                  </span>
                  <span className="text-sm text-textSecondary">/10</span>
                  <TrendArrow direction={painTrend.direction} />
                </div>
                {painTrend.previous7dAvg !== null && (
                  <div className="mt-1 text-xs text-textSecondary">
                    Semana anterior: {painTrend.previous7dAvg}/10
                    {" "}
                    ({painTrend.delta > 0 ? "+" : ""}{painTrend.delta})
                  </div>
                )}
                {painAlert && (
                  <div className="mt-2 text-xs font-semibold text-red-600">
                    ⚠ Por encima de tu promedio histórico
                  </div>
                )}
              </div>
              <span className="text-3xl">🩹</span>
            </div>
          </InsightCard>
        )}

        {highPainStreak > 0 ? (
          <InsightCard alert>
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-textSecondary mb-1">
                  Racha de dolor alto
                </div>
                <div className="text-3xl font-extrabold text-textPrimary">
                  {highPainStreak}
                  <span className="text-sm font-normal text-textSecondary ml-1">
                    {highPainStreak === 1 ? "día" : "días"}
                  </span>
                </div>
                <div className="mt-1 text-xs text-textSecondary">
                  Consecutivos con dolor &gt; 5/10
                </div>
              </div>
              <span className="text-3xl">🔴</span>
            </div>
          </InsightCard>
        ) : noPainStreak > 0 ? (
          <InsightCard>
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-textSecondary mb-1">
                  Días sin dolor severo
                </div>
                <div className="text-3xl font-extrabold text-textPrimary">
                  {noPainStreak}
                  <span className="text-sm font-normal text-textSecondary ml-1">
                    {noPainStreak === 1 ? "día" : "días"}
                  </span>
                </div>
                <div className="mt-1 text-xs text-textSecondary">
                  Consecutivos con dolor &lt; 3/10
                </div>
              </div>
              <span className="text-3xl">✅</span>
            </div>
          </InsightCard>
        ) : null}

        {sickDays > 0 && (
          <InsightCard>
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-textSecondary mb-1">
                  Días enfermo
                </div>
                <div className="text-3xl font-extrabold text-textPrimary">
                  {sickDays}
                  <span className="text-sm font-normal text-textSecondary ml-1">
                    de {totalEntries}
                  </span>
                </div>
                <div className="mt-1 text-xs text-textSecondary">
                  {Math.round((sickDays / totalEntries) * 100)}% de los días registrados
                </div>
              </div>
              <span className="text-3xl">🤒</span>
            </div>
          </InsightCard>
        )}
      </div>

      {/* Correlations */}
      {(correlations.sleep || correlations.stress || correlations.medication) && (
        <InsightCard>
          <SectionTitle>🔗 Correlaciones con el dolor</SectionTitle>
          <div className="space-y-5">
            {correlations.sleep && (
              <CorrelationRow corr={correlations.sleep} />
            )}
            {correlations.stress && (
              <CorrelationRow corr={correlations.stress} />
            )}
            {correlations.medication && (
              <CorrelationRow corr={correlations.medication} invertedGood />
            )}
          </div>
        </InsightCard>
      )}

      {/* Energy distribution */}
      <InsightCard>
        <SectionTitle>⚡ Distribución de energía</SectionTitle>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl bg-red-50 px-3 py-3">
            <div className="text-2xl font-extrabold text-red-600">{energyDistribution.low}</div>
            <div className="text-xs text-textSecondary mt-0.5">Baja</div>
            <div className="text-[10px] text-textSecondary">(&lt; 4/10)</div>
            <div className="text-xs font-semibold text-red-500 mt-1">{energyPct(energyDistribution.low)}%</div>
          </div>
          <div className="rounded-xl bg-amber-50 px-3 py-3">
            <div className="text-2xl font-extrabold text-amber-600">{energyDistribution.mid}</div>
            <div className="text-xs text-textSecondary mt-0.5">Media</div>
            <div className="text-[10px] text-textSecondary">(4–7/10)</div>
            <div className="text-xs font-semibold text-amber-500 mt-1">{energyPct(energyDistribution.mid)}%</div>
          </div>
          <div className="rounded-xl bg-green-50 px-3 py-3">
            <div className="text-2xl font-extrabold text-green-600">{energyDistribution.high}</div>
            <div className="text-xs text-textSecondary mt-0.5">Alta</div>
            <div className="text-[10px] text-textSecondary">(&gt; 7/10)</div>
            <div className="text-xs font-semibold text-green-500 mt-1">{energyPct(energyDistribution.high)}%</div>
          </div>
        </div>

        {/* Bar visual */}
        {energyTotal > 0 && (
          <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full">
            {energyDistribution.low > 0 && (
              <div
                className="bg-red-400"
                style={{ width: `${energyPct(energyDistribution.low)}%` }}
              />
            )}
            {energyDistribution.mid > 0 && (
              <div
                className="bg-amber-400"
                style={{ width: `${energyPct(energyDistribution.mid)}%` }}
              />
            )}
            {energyDistribution.high > 0 && (
              <div
                className="bg-green-400"
                style={{ width: `${energyPct(energyDistribution.high)}%` }}
              />
            )}
          </div>
        )}
      </InsightCard>

      <div className="text-center text-xs text-textSecondary">
        Basado en {totalEntries} {totalEntries === 1 ? "registro" : "registros"}
      </div>
    </div>
  );
}
