import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import { KeyboardAvoidingView, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { NoteEditorScreen } from "@/components/notes/NoteEditorScreen";
import { NotesListScreen } from "@/components/notes/NotesListScreen";
import { notesThemes } from "@/constants/notesTheme";
import { notesData } from "@/data/notes";
import type { Note, NotesScreen } from "@/types/note";

function formatNoteDate(date: Date) {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
    .concat(" • ")
    .concat(
      date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      })
    );
}

export default function Index() {
  const [screen, setScreen] = useState<NotesScreen>("list");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notes, setNotes] = useState<Note[]>(notesData);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState("");
  const [draftContent, setDraftContent] = useState("");
  const currentTheme = isDarkMode ? notesThemes.dark : notesThemes.light;
  const { width } = useWindowDimensions();

  const isTablet = width > 768;
  const horizontalPadding = isTablet ? 40 : 15;
  const headingSize = isTablet ? 42 : 28;
  const noteCardPadding = isTablet ? 22 : 14;
  const titleInputSize = isTablet ? 34 : 26;
  const bodyFontSize = isTablet ? 20 : 16;
  const filteredNotes = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    if (!normalizedQuery) {
      return notes;
    }

    return notes.filter((note) => {
      const searchableText = `${note.title} ${note.content}`.toLowerCase();
      return searchableText.includes(normalizedQuery);
    });
  }, [notes, searchQuery]);
  const selectedNote =
    selectedNoteId === null
      ? null
      : notes.find((note) => note.id === selectedNoteId) ?? null;

  function openNewNote() {
    setSelectedNoteId(null);
    setDraftTitle("");
    setDraftContent("");
    setScreen("editor");
  }

  function openExistingNote(noteId: string) {
    const note = notes.find((item) => item.id === noteId);

    if (!note) {
      return;
    }

    setSelectedNoteId(note.id);
    setDraftTitle(note.title);
    setDraftContent(note.content);
    setScreen("editor");
  }

  function saveNote() {
    const trimmedTitle = draftTitle.trim();
    const trimmedContent = draftContent.trim();

    if (!trimmedTitle && !trimmedContent) {
      setScreen("list");
      return;
    }

    const timestamp = formatNoteDate(new Date());

    if (selectedNoteId) {
      setNotes((currentNotes) =>
        currentNotes.map((note) =>
          note.id === selectedNoteId
            ? {
                ...note,
                title: trimmedTitle || "Untitled Note",
                content: trimmedContent,
                date: timestamp,
              }
            : note
        )
      );
    } else {
      const newNote: Note = {
        id: Date.now().toString(),
        title: trimmedTitle || "Untitled Note",
        content: trimmedContent,
        date: timestamp,
      };

      setNotes((currentNotes) => [newNote, ...currentNotes]);
    }

    setScreen("list");
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <KeyboardAvoidingView style={{ flex: 1 }}>
        <StatusBar style="light" />
        {screen === "list" ? (
          <NotesListScreen
            notes={filteredNotes}
            searchQuery={searchQuery}
            theme={currentTheme}
            isDarkMode={isDarkMode}
            isTablet={isTablet}
            horizontalPadding={horizontalPadding}
            headingSize={headingSize}
            noteCardPadding={noteCardPadding}
            onChangeSearch={setSearchQuery}
            onToggleTheme={setIsDarkMode}
            onOpenNewNote={openNewNote}
            onOpenNote={openExistingNote}
          />
        ) : (
          <NoteEditorScreen
            theme={currentTheme}
            titleInputSize={titleInputSize}
            bodyFontSize={bodyFontSize}
            headerTitle={selectedNote ? "Edit Note" : "New Note"}
            noteTitle={draftTitle}
            noteContent={draftContent}
            onChangeTitle={setDraftTitle}
            onChangeContent={setDraftContent}
            onBackPress={() => setScreen("list")}
            onSavePress={saveNote}
          />
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
