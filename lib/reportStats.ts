import type { Entry } from "@app-types/symptoms";
import { habitDefinitions } from "@mock/habits";
import { moods } from "@lib/moods";

function avg(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

// ─── Symptom Insights ────────────────────────────────────────────────────────

export type TrendDirection = "up" | "down" | "stable";

export interface PainTrend {
  current7dAvg: number;
  previous7dAvg: number | null;
  direction: TrendDirection;
  delta: number;
}

export interface Correlation {
  conditionLabel: string;
  conditionMet: { avgPain: number; days: number };
  conditionNotMet: { avgPain: number; days: number };
}

export interface EnergyDistribution {
  low: number;
  mid: number;
  high: number;
}

export interface SymptomsInsights {
  painTrend: PainTrend | null;
  highPainStreak: number;
  noPainStreak: number;
  painAlert: boolean;
  correlations: {
    sleep: Correlation | null;
    stress: Correlation | null;
    medication: Correlation | null;
  };
  energyDistribution: EnergyDistribution;
  sickDays: number;
  totalEntries: number;
}

export function computeSymptomsInsights(entries: Entry[]): SymptomsInsights {
  const sorted = [...entries].sort((a, b) => a.date.localeCompare(b.date));
  const total = sorted.length;

  if (total === 0) {
    return {
      painTrend: null,
      highPainStreak: 0,
      noPainStreak: 0,
      painAlert: false,
      correlations: { sleep: null, stress: null, medication: null },
      energyDistribution: { low: 0, mid: 0, high: 0 },
      sickDays: 0,
      totalEntries: 0,
    };
  }

  // Pain trend: last 7 vs previous 7
  const last7 = sorted.slice(-7);
  const prev7 = sorted.slice(-14, -7);
  const current7dAvg = round1(avg(last7.map((e) => e.pain)));
  const previous7dAvg = prev7.length > 0 ? round1(avg(prev7.map((e) => e.pain))) : null;
  const delta = previous7dAvg !== null ? round1(current7dAvg - previous7dAvg) : 0;
  const direction: TrendDirection =
    previous7dAvg === null || Math.abs(delta) < 0.5
      ? "stable"
      : delta > 0
        ? "up"
        : "down";

  const painTrend: PainTrend = { current7dAvg, previous7dAvg, direction, delta };

  // Historical avg for alert
  const historicalAvg = round1(avg(sorted.map((e) => e.pain)));
  const painAlert = previous7dAvg !== null && current7dAvg > historicalAvg + 0.5;

  // High-pain streak (consecutive days from most recent with pain > 5)
  let highPainStreak = 0;
  for (let i = sorted.length - 1; i >= 0; i--) {
    if (sorted[i].pain > 5) highPainStreak++;
    else break;
  }

  // No-severe-pain streak (consecutive days from most recent with pain < 3)
  let noPainStreak = 0;
  for (let i = sorted.length - 1; i >= 0; i--) {
    if (sorted[i].pain < 3) noPainStreak++;
    else break;
  }

  // Correlation: sleep < 6h vs pain
  function buildCorrelation(
    conditionLabel: string,
    metEntries: Entry[],
    notMetEntries: Entry[],
  ): Correlation | null {
    if (metEntries.length === 0 || notMetEntries.length === 0) return null;
    return {
      conditionLabel,
      conditionMet: {
        avgPain: round1(avg(metEntries.map((e) => e.pain))),
        days: metEntries.length,
      },
      conditionNotMet: {
        avgPain: round1(avg(notMetEntries.map((e) => e.pain))),
        days: notMetEntries.length,
      },
    };
  }

  const sleepLow = sorted.filter((e) => e.sleepHours > 0 && e.sleepHours < 6);
  const sleepOk = sorted.filter((e) => e.sleepHours >= 6);
  const sleepCorr = buildCorrelation("Sueño < 6h", sleepLow, sleepOk);

  const stressHigh = sorted.filter((e) => typeof e.habits?.stress === "number" && (e.habits.stress as number) > 6);
  const stressLow = sorted.filter((e) => typeof e.habits?.stress === "number" && (e.habits.stress as number) <= 6);
  const stressCorr = buildCorrelation("Estrés > 6", stressHigh, stressLow);

  const medYes = sorted.filter((e) => e.habits?.medicationTaken === true);
  const medNo = sorted.filter((e) => e.habits?.medicationTaken === false);
  const medCorr = buildCorrelation("Con medicación", medYes, medNo);

  // Energy distribution
  const energyDistribution: EnergyDistribution = {
    low: sorted.filter((e) => e.energy < 4).length,
    mid: sorted.filter((e) => e.energy >= 4 && e.energy <= 7).length,
    high: sorted.filter((e) => e.energy > 7).length,
  };

  // Sick days
  const sickDays = sorted.filter((e) => e.habits?.sick === true).length;

  return {
    painTrend,
    highPainStreak,
    noPainStreak,
    painAlert,
    correlations: { sleep: sleepCorr, stress: stressCorr, medication: medCorr },
    energyDistribution,
    sickDays,
    totalEntries: total,
  };
}

export interface MoodStat {
  emoji: string;
  label: string;
  count: number;
}

export interface HabitStat {
  key: string;
  label: string;
  emoji: string;
  type: "boolean" | "number";
  unit?: string;
  activeDays: number;
  totalDays: number;
  total?: number;
  avgPerDay?: number;
}

export interface NoteStat {
  date: string;
  text: string;
}

export interface ReportStats {
  totalEntries: number;
  dateRange: { from: string; to: string } | null;
  sleep: {
    avgHours: number;
    avgQuality: number;
    lowSleepDays: number;
  };
  symptoms: {
    avgEnergy: number;
    avgPain: number;
    highPainDays: number;
  };
  moodDistribution: MoodStat[];
  dominantMood: MoodStat | null;
  habits: HabitStat[];
  notes: NoteStat[];
}

export function computeReportStats(entries: Entry[]): ReportStats {
  if (entries.length === 0) {
    return {
      totalEntries: 0,
      dateRange: null,
      sleep: { avgHours: 0, avgQuality: 0, lowSleepDays: 0 },
      symptoms: { avgEnergy: 0, avgPain: 0, highPainDays: 0 },
      moodDistribution: [],
      dominantMood: null,
      habits: [],
      notes: [],
    };
  }

  const sorted = [...entries].sort((a, b) => a.date.localeCompare(b.date));
  const dateRange = { from: sorted[0].date, to: sorted[sorted.length - 1].date };
  const totalEntries = entries.length;

  // Sleep
  const sleepHours = entries.map((e) => e.sleepHours);
  const sleepQuality = entries.map((e) => e.sleepQuality);
  const lowSleepDays = sleepHours.filter((h) => h > 0 && h < 6).length;

  // Symptoms
  const energyVals = entries.map((e) => e.energy);
  const painVals = entries.map((e) => e.pain);
  const highPainDays = painVals.filter((p) => p > 5).length;

  // Mood distribution
  const moodCounts: Record<string, number> = {};
  for (const e of entries) {
    const idx = Math.min(Math.round(e.mood / 2.5), moods.length - 1);
    const m = moods[idx];
    if (m) moodCounts[m.id] = (moodCounts[m.id] ?? 0) + 1;
  }
  const moodDistribution: MoodStat[] = moods
    .map((m) => ({ emoji: m.emoji, label: m.label, count: moodCounts[m.id] ?? 0 }))
    .filter((m) => m.count > 0)
    .sort((a, b) => b.count - a.count);
  const dominantMood = moodDistribution[0] ?? null;

  // Habits
  const habits: HabitStat[] = habitDefinitions
    .map((h) => {
      if (h.type === "boolean") {
        const activeDays = entries.filter((e) => e.habits?.[h.key] === true).length;
        return {
          key: h.key,
          label: h.label,
          emoji: h.emoji ?? "",
          type: h.type,
          unit: h.unit,
          activeDays,
          totalDays: totalEntries,
        } satisfies HabitStat;
      } else {
        const vals = entries
          .map((e) => e.habits?.[h.key])
          .filter((v): v is number => typeof v === "number" && v > 0);
        const activeDays = vals.length;
        const total = vals.reduce((a, b) => a + b, 0);
        return {
          key: h.key,
          label: h.label,
          emoji: h.emoji ?? "",
          type: h.type,
          unit: h.unit,
          activeDays,
          totalDays: totalEntries,
          total,
          avgPerDay: activeDays > 0 ? round1(total / totalEntries) : 0,
        } satisfies HabitStat;
      }
    })
    .filter((h) => h.activeDays > 0)
    .sort((a, b) => b.activeDays - a.activeDays);

  // Notes
  const notes: NoteStat[] = sorted
    .filter((e) => e.notes?.trim())
    .map((e) => ({ date: e.date, text: e.notes.trim() }));

  return {
    totalEntries,
    dateRange,
    sleep: {
      avgHours: round1(avg(sleepHours.filter((h) => h > 0))),
      avgQuality: round1(avg(sleepQuality.filter((q) => q > 0))),
      lowSleepDays,
    },
    symptoms: {
      avgEnergy: round1(avg(energyVals)),
      avgPain: round1(avg(painVals)),
      highPainDays,
    },
    moodDistribution,
    dominantMood,
    habits,
    notes,
  };
}
