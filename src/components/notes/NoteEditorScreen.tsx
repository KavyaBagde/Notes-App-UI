import Ionicons from "@expo/vector-icons/Ionicons";
import { ImageBackground } from "expo-image";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import type { NotesTheme } from "@/types/note";

type NoteEditorScreenProps = {
  theme: NotesTheme;
  titleInputSize: number;
  bodyFontSize: number;
  headerTitle: string;
  noteTitle: string;
  noteContent: string;
  onChangeTitle: (value: string) => void;
  onChangeContent: (value: string) => void;
  onBackPress: () => void;
  onSavePress: () => void;
};

export function NoteEditorScreen({
  theme,
  titleInputSize,
  bodyFontSize,
  headerTitle,
  noteTitle,
  noteContent,
  onChangeTitle,
  onChangeContent,
  onBackPress,
  onSavePress,
}: NoteEditorScreenProps) {
  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ImageBackground
        source={{
          uri: "https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=1200&auto=format&fit=crop",
        }}
        imageStyle={styles.headerImage}
        style={styles.header}
      >
        <View style={styles.overlay}>
          <Pressable onPress={onBackPress} style={styles.backButton}>
            <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
          </Pressable>

          <Text style={styles.headerText}>{headerTitle}</Text>

          <Pressable style={styles.saveButton} onPress={onSavePress}>
            <Text style={[styles.saveButtonText, { color: theme.primary }]}>
              Save
            </Text>
          </Pressable>
        </View>
      </ImageBackground>

      <TextInput
        style={[
          styles.titleInput,
          {
            borderColor: theme.border,
            color: theme.text,
            fontSize: titleInputSize,
          },
        ]}
        placeholder="Note title"
        placeholderTextColor={theme.subText}
        value={noteTitle}
        onChangeText={onChangeTitle}
      />

      <TextInput
        style={[
          styles.bodyInput,
          {
            backgroundColor: theme.card,
            borderColor: theme.border,
            color: theme.text,
            fontSize: bodyFontSize,
          },
        ]}
        placeholder="Start writing your note..."
        placeholderTextColor={theme.subText}
        multiline
        textAlignVertical="top"
        value={noteContent}
        onChangeText={onChangeContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 15,
    paddingTop: 45,
  },
  header: {
    alignItems: "flex-start",
    borderRadius: 24,
    flexDirection: "row",
    height: 170,
    justifyContent: "space-between",
    marginBottom: 24,
    overflow: "hidden",
  },
  headerImage: {
    borderRadius: 24,
  },
  overlay: {
    alignItems: "flex-start",
    backgroundColor: "rgba(0,0,0,0.35)",
    borderRadius: 24,
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 18,
  },
  backButton: {
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 19,
    height: 38,
    justifyContent: "center",
    width: 38,
  },
  headerText: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
    marginTop: 5,
  },
  saveButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  saveButtonText: {
    fontWeight: "700",
  },
  titleInput: {
    borderBottomWidth: 1,
    fontWeight: "700",
    marginBottom: 18,
    paddingBottom: 12,
  },
  bodyInput: {
    borderRadius: 20,
    borderWidth: 1,
    flex: 1,
    lineHeight: 24,
    padding: 18,
  },
});
