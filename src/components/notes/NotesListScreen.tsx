import { FlatList, StyleSheet, Text, View } from "react-native";

import type { Note, NotesTheme } from "@/types/note";

import { NoteCard } from "./NoteCard";
import { NotesHeader } from "./NotesHeader";
import { SearchBar } from "./SearchBar";
import { ThemeToggle } from "./ThemeToggle";

type NotesListScreenProps = {
  notes: Note[];
  searchQuery: string;
  theme: NotesTheme;
  isDarkMode: boolean;
  isTablet: boolean;
  horizontalPadding: number;
  headingSize: number;
  noteCardPadding: number;
  onChangeSearch: (value: string) => void;
  onToggleTheme: (value: boolean) => void;
  onOpenNewNote: () => void;
  onOpenNote: (noteId: string) => void;
};

export function NotesListScreen({
  notes,
  searchQuery,
  theme,
  isDarkMode,
  isTablet,
  horizontalPadding,
  headingSize,
  noteCardPadding,
  onChangeSearch,
  onToggleTheme,
  onOpenNewNote,
  onOpenNote,
}: NotesListScreenProps) {
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
          paddingHorizontal: horizontalPadding,
        },
      ]}
    >
      <NotesHeader theme={theme} onAddPress={onOpenNewNote} />

      <Text style={[styles.heading, { color: theme.text, fontSize: headingSize }]}>
        My Notes
      </Text>

      <SearchBar
        theme={theme}
        value={searchQuery}
        onChangeText={onChangeSearch}
      />
      <ThemeToggle
        theme={theme}
        isDarkMode={isDarkMode}
        onToggle={onToggleTheme}
      />

      <View style={styles.notesSection}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Notes</Text>

        <FlatList
          numColumns={isTablet ? 2 : 1}
          data={notes}
          key={isTablet ? "tablet" : "phone"}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <NoteCard
              note={item}
              theme={theme}
              isTablet={isTablet}
              padding={noteCardPadding}
              onPress={() => onOpenNote(item.id)}
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heading: {
    fontWeight: "700",
  },
  notesSection: {
    flex: 1,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
  },
  listContent: {
    paddingBottom: 30,
  },
});
