import type { HabitDefinition, HabitValue } from "@app-types/symptoms";

export const habitDefinitions: HabitDefinition[] = [
  { key: "caffeine",           label: "Cafeína",            type: "number",  unit: "tazas",    emoji: "\u2615" },
  { key: "alcohol",            label: "Alcohol",            type: "number",  unit: "unidades", emoji: "\uD83C\uDF77" },
  { key: "exerciseMinutes",    label: "Ejercicio",          type: "number",  unit: "min",      emoji: "\uD83C\uDFC3" },
  { key: "waterCups",          label: "Hidratación",        type: "number",  unit: "vasos",    emoji: "\uD83D\uDCA7" },
  { key: "medicationTaken",    label: "Medicación tomada",  type: "boolean",                   emoji: "\uD83D\uDC8A" },
  { key: "screenMinutesNight", label: "Pantallas (noche)",  type: "number",  unit: "min",      emoji: "\uD83D\uDCF1" },
  { key: "napMinutes",         label: "Siesta",             type: "number",  unit: "min",      emoji: "\uD83D\uDCA4" },
  { key: "readingMinutes",     label: "Lectura",            type: "number",  unit: "min",      emoji: "\uD83D\uDCDA" },
  { key: "meditationMinutes",  label: "Meditación",         type: "number",  unit: "min",      emoji: "\ud83E\uDDD8\u200D\u2640\uFe0F" },
  { key: "stress",             label: "Estrés percibido",   type: "number",  unit: "/10",      emoji: "\uD83E\uDDE0", max: 10 },
  { key: "cycle",              label: "Ciclo/menstruación", type: "boolean",                   emoji: "\uD83D\uDDD3\uFE0F" },
  { key: "sick",               label: "Enfermedad/resfriado", type: "boolean",                 emoji: "\uD83E\uDD12" },
];

export const defaultHabitValues: Record<string, HabitValue> = Object.fromEntries(
  habitDefinitions.map((h) => [h.key, h.type === "boolean" ? false : 0]),
);
