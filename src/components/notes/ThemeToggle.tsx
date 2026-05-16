import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Switch, View } from "react-native";

import type { NotesTheme } from "@/types/note";

type ThemeToggleProps = {
  theme: NotesTheme;
  isDarkMode: boolean;
  onToggle: (value: boolean) => void;
};

export function ThemeToggle({
  theme,
  isDarkMode,
  onToggle,
}: ThemeToggleProps) {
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
      <Ionicons name="moon-outline" size={20} color={theme.icon} />
      <Switch
        value={isDarkMode}
        onValueChange={onToggle}
        trackColor={{ false: "#E5E7EB", true: "#7C6CF2" }}
        thumbColor="#FFFFFF"
        ios_backgroundColor="#E5E7EB"
        style={styles.switch}
      />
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
    justifyContent: "space-between",
    marginTop: 15,
    paddingHorizontal: 15,
  },
  switch: {
    transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }],
  },
});
