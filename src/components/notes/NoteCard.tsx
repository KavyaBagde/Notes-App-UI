import { Pressable, StyleSheet, Text, View } from "react-native";

import type { Note, NotesTheme } from "@/types/note";

type NoteCardProps = {
  note: Note;
  theme: NotesTheme;
  isTablet: boolean;
  padding: number;
  onPress: () => void;
};

export function NoteCard({
  note,
  theme,
  isTablet,
  padding,
  onPress,
}: NoteCardProps) {
  return (
    <Pressable
      style={[
        styles.card,
        {
          backgroundColor: theme.card,
          borderColor: theme.border,
          marginRight: isTablet ? 10 : 0,
          padding,
          width: isTablet ? "48%" : "100%",
        },
      ]}
      onPress={onPress}
    >
      <View style={[styles.iconBox, { backgroundColor: theme.noteIconBg }]}>
        <Text style={styles.icon}>📝</Text>
      </View>

      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.text }]}>{note.title}</Text>
        <Text
          style={[styles.preview, { color: theme.subText }]}
          numberOfLines={2}
        >
          {note.content}
        </Text>
        <Text style={[styles.date, { color: theme.subText }]}>{note.date}</Text>
      </View>

      <Text style={[styles.arrow, { color: theme.text }]}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    borderRadius: 18,
    borderWidth: 1,
    elevation: 3,
    flexDirection: "row",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },
  iconBox: {
    alignItems: "center",
    borderRadius: 14,
    height: 48,
    justifyContent: "center",
    marginRight: 12,
    width: 48,
  },
  icon: {
    fontSize: 22,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 4,
  },
  preview: {
    fontSize: 12,
    lineHeight: 17,
    marginBottom: 6,
  },
  date: {
    fontSize: 11,
  },
  arrow: {
    fontSize: 28,
    marginLeft: 8,
  },
});
