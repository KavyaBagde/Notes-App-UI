import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, View } from "react-native";

import type { NotesTheme } from "@/types/note";

type NotesHeaderProps = {
  theme: NotesTheme;
  onAddPress: () => void;
};

export function NotesHeader({ theme, onAddPress }: NotesHeaderProps) {
  return (
    <View style={styles.header}>
      <Ionicons name="menu" size={34} color={theme.text} />
      <Pressable
        style={[styles.addButton, { backgroundColor: theme.primary }]}
        onPress={onAddPress}
      >
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 45,
  },
  addButton: {
    borderRadius: 50,
    padding: 5,
  },
});
