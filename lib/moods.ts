export const moods = [
  { id: "bad",       label: "Mal",         emoji: "\uD83D\uDE1E", bg: "bg-rose-100",   ring: "ring-rose-400",   text: "text-rose-700",   btnBg: "bg-rose-500"   },
  { id: "not-great", label: "No tan bien", emoji: "\uD83D\uDE15", bg: "bg-orange-100", ring: "ring-orange-400", text: "text-orange-700", btnBg: "bg-orange-500" },
  { id: "okay",      label: "Regular",     emoji: "\uD83D\uDE10", bg: "bg-purple-100", ring: "ring-purple-400", text: "text-purple-700", btnBg: "bg-purple-500" },
  { id: "good",      label: "Bien",        emoji: "\uD83D\uDE42", bg: "bg-indigo-100", ring: "ring-indigo-400", text: "text-indigo-700", btnBg: "bg-indigo-500" },
  { id: "great",     label: "Excelente",   emoji: "\uD83D\uDE04", bg: "bg-teal-100",   ring: "ring-teal-400",   text: "text-teal-700",   btnBg: "bg-teal-500"   },
] as const;

export type MoodId = (typeof moods)[number]["id"];
