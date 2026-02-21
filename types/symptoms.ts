export type IsoDate = `${number}-${number}-${number}`;

export interface HabitDefinition {
  key: string;
  label: string;
  type: "boolean" | "number";
  unit?: string;
  emoji?: string;
  max?: number;
}

export type HabitValue = boolean | number;

export interface Entry {
  id: string;
  date: IsoDate;
  time?: string;
  sleepHours: number;
  sleepQuality: number;
  energy: number;
  pain: number;
  mood: number;
  notes: string;
  habits: Record<string, HabitValue>;
  createdAt: string;
  updatedAt: string;
}

export interface NewEntryInput {
  date: IsoDate;
  time?: string;
  sleepHours: number;
  sleepQuality: number;
  energy: number;
  pain: number;
  mood: number;
  notes: string;
  habits: Record<string, HabitValue>;
}
