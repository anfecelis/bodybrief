import type { Entry, IsoDate } from "@app-types/symptoms";

function isoDateFromOffset(daysOffset: number): IsoDate {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}` as IsoDate;
}

function makeId(prefix: string, i: number) {
  return `${prefix}_${i}`;
}

export const seedEntries: Entry[] = Array.from({ length: 10 }).map((_, i) => {
  const date = isoDateFromOffset(-(9 - i));
  const now = new Date().toISOString();

  return {
    id: makeId("entry", i + 1),
    date,
    sleepHours: 6 + (i % 3),
    sleepQuality: 6 + ((i + 1) % 4),
    energy: 5 + (i % 5),
    pain: 2 + (i % 4),
    mood: 5 + ((i + 2) % 5),
    notes: i % 3 === 0 ? "Día tranquilo." : "",
    habits: {
      caffeine: (i % 3) + 1,
      alcohol: i % 5 === 0 ? 2 : 0,
      exerciseMinutes: i % 2 === 0 ? 30 : 0,
      waterCups: 6 + (i % 4),
      medicationTaken: i % 4 !== 0,
      screenMinutesNight: 40 + i * 5,
      napMinutes: i % 3 === 0 ? 20 : 0,
      readingMinutes: i % 2 === 0 ? 20 : 0,
      meditationMinutes: i % 4 === 0 ? 10 : 0,
      stress: 3 + (i % 6),
      cycle: false,
      sick: i % 7 === 0,
    },
    time: undefined,
    createdAt: now,
    updatedAt: now,
  };
});
