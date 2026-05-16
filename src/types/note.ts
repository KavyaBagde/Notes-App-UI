export type Note = {
  id: string;
  title: string;
  content: string;
  date: string;
};

export type NotesTheme = {
  background: string;
  card: string;
  border: string;
  text: string;
  subText: string;
  icon: string;
  primary: string;
  noteIconBg: string;
};

export type NotesScreen = "list" | "editor";
