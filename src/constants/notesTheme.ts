import type { NotesTheme } from "@/types/note";

export const notesThemes: Record<"light" | "dark", NotesTheme> = {
  light: {
    background: "#F8F9FB",
    card: "#FFFFFF",
    border: "#E5E7EB",
    text: "#111827",
    subText: "#6B7280",
    icon: "#6F7281",
    primary: "#6563DB",
    noteIconBg: "#EDE9FE",
  },
  dark: {
    background: "#0F172A",
    card: "#1E293B",
    border: "#334155",
    text: "#F8FAFC",
    subText: "#94A3B8",
    icon: "#CBD5E1",
    primary: "#7C6CF2",
    noteIconBg: "#312E81",
  },
};
