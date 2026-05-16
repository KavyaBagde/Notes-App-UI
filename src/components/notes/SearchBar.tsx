import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, TextInput, View } from "react-native";

import type { NotesTheme } from "@/types/note";

type SearchBarProps = {
  theme: NotesTheme;
  value: string;
  onChangeText: (value: string) => void;
};

export function SearchBar({ theme, value, onChangeText }: SearchBarProps) {
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.card,
          borderColor: theme.border,
        },
      ]}
    >
      <Ionicons name="search" size={20} color={theme.icon} />
      <TextInput
        style={[styles.input, { color: theme.text }]}
        placeholder="Search notes..."
        placeholderTextColor={theme.subText}
        value={value}
        onChangeText={onChangeText}
      />
      <Ionicons name="filter" size={20} color={theme.icon} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    borderRadius: 10,
    borderWidth: 1,
    elevation: 1,
    flexDirection: "row",
    gap: 3,
    marginTop: 35,
    paddingHorizontal: 15,
    paddingVertical: 4,
  },
  input: {
    width: "84%",
  },
});
