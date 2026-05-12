import Ionicons from "@expo/vector-icons/Ionicons";
import { ImageBackground } from "expo-image";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  useColorScheme,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const notesData = [
  {
    id: "1",
    title: "Meeting Notes",
    content:
      "Discuss UI assignment requirements and finalize the mobile layout design for both screens.",
    date: "May 11, 2026 • 10:30 AM",
  },
  {
    id: "2",
    title: "Shopping List",
    content:
      "Milk, Bread, Eggs, Coffee, Fruits, and some snacks for the weekend.",
    date: "May 10, 2026 • 06:45 PM",
  },
  {
    id: "3",
    title: "Project Ideas",
    content:
      "Build a modern productivity app using React Native and Expo with offline support.",
    date: "May 9, 2026 • 09:15 AM",
  },
  {
    id: "4",
    title: "Daily Journal",
    content:
      "Today I learned about KeyboardAvoidingView and responsive layouts in React Native.",
    date: "May 8, 2026 • 08:20 PM",
  },
];

const themes = {
  light: {
    background: "#F8F9FB",
    card: "#FFFFFF",
    border: "#E5E7EB",
    text: "#111827",
    subText: "#6B7280",
    icon: "#6f7281",
    primary: "#6563db",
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

export default function Index() {
  const [screen, setScreen] = useState("list");
  const systemColor = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const currentTheme = isDarkMode ? themes.dark : themes.light;
  const { width, height } = useWindowDimensions();

  const isTablet = width > 768;

  const horizontalPadding = isTablet ? 40 : 15;

  const headingSize = isTablet ? 42 : 28;

  const noteCardPadding = isTablet ? 22 : 14;

  const titleInputSize = isTablet ? 34 : 26;

  const bodyFontSize = isTablet ? 20 : 16;

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <KeyboardAvoidingView style={{ flex: 1 }}>
        {/* StatusBar */}
        <StatusBar style={"light"} />
        {screen === "list" ? (
          <View
            style={[
              styles.container,
              {
                backgroundColor: currentTheme.background,
                paddingHorizontal: horizontalPadding,
              },
            ]}
          >
            {/* header */}
            <View style={styles.header}>
              <Ionicons name="menu" size={34} color={currentTheme.text} />
              <Pressable
                style={styles.addBtn}
                onPress={() => setScreen("editor")}
              >
                <Ionicons name="add" size={28} color="white" />
              </Pressable>
            </View>

            {/* Heading */}
            <View>
              <Text
                style={[
                  styles.heading,
                  {
                    color: currentTheme.text,
                    fontSize: headingSize,
                  },
                ]}
              >
                My Notes
              </Text>
            </View>

            {/* search bar */}
            <View
              style={[
                styles.searchContainer,
                {
                  backgroundColor: currentTheme.card,
                  borderColor: currentTheme.border,
                },
              ]}
            >
              <Ionicons name="search" size={20} color={currentTheme.icon} />
              <TextInput
                style={[styles.searchInput, { color: currentTheme.text }]}
                placeholder="Search notes..."
                placeholderTextColor={currentTheme.subText}
              />
              <Ionicons name="filter" size={20} color={currentTheme.icon} />
            </View>

            {/* theme toggle */}
            <View
              style={[
                styles.themeContainer,
                {
                  backgroundColor: currentTheme.card,
                  borderColor: currentTheme.border,
                },
              ]}
            >
              <Ionicons name="moon-outline" size={20} color="#6f7281" />
              <Switch
                value={isDarkMode}
                onValueChange={setIsDarkMode}
                trackColor={{
                  false: "#E5E7EB",
                  true: "#7C6CF2",
                }}
                thumbColor={isDarkMode ? "#FFFFFF" : "#FFFFFF"}
                ios_backgroundColor="#E5E7EB"
                style={{
                  transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }],
                }}
              />
            </View>

            {/* notes section */}
            <View style={styles.notesSection}>
              <Text style={[styles.sectionTitle, { color: currentTheme.text }]}>
                Notes
              </Text>

              <FlatList
                numColumns={isTablet ? 2 : 1}
                data={notesData}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                  <Pressable
                    style={[
                      styles.noteCard,
                      {
                        backgroundColor: currentTheme.card,
                        borderColor: currentTheme.border,
                        padding: noteCardPadding,
                        width: isTablet ? "48%" : "100%",
                        marginRight: isTablet ? 10 : 0,
                      },
                    ]}
                    onPress={() => setScreen("editor")}
                  >
                    <View
                      style={[
                        styles.noteIconBox,
                        {
                          backgroundColor: currentTheme.noteIconBg,
                        },
                      ]}
                    >
                      <Text style={styles.noteIcon}>📝</Text>
                    </View>

                    <View style={styles.noteContent}>
                      <Text
                        style={[styles.noteTitle, { color: currentTheme.text }]}
                      >
                        {item.title}
                      </Text>
                      <Text
                        style={[
                          styles.notePreview,
                          { color: currentTheme.subText },
                        ]}
                        numberOfLines={2}
                      >
                        {item.content}
                      </Text>
                      <Text
                        style={[
                          styles.noteDate,
                          { color: currentTheme.subText },
                        ]}
                      >
                        {item.date}
                      </Text>
                    </View>

                    <Text style={[styles.arrow, { color: currentTheme.text }]}>
                      ›
                    </Text>
                  </Pressable>
                )}
              />
            </View>
          </View>
        ) : (
          <View
            style={[
              styles.editorContainer,
              { backgroundColor: currentTheme.background },
            ]}
          >
            <ImageBackground
              source={{
                uri: "https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=1200&auto=format&fit=crop",
              }}
              imageStyle={{
                borderRadius: 24,
              }}
              style={styles.editorHeader}
            >
              <View style={styles.overlay}>
                <Pressable
                  onPress={() => setScreen("list")}
                  style={styles.backBtn}
                >
                  <Ionicons name="arrow-back" size={22} color="white" />
                </Pressable>

                <Text style={styles.editorHeaderText}>New Note</Text>

                <Pressable style={styles.saveBtn}>
                  <Text
                    style={[
                      styles.saveBtnText,
                      { color: currentTheme.primary },
                    ]}
                  >
                    Save
                  </Text>
                </Pressable>
              </View>
            </ImageBackground>

            <TextInput
              style={[
                styles.titleInput,
                {
                  color: currentTheme.text,
                  borderColor: currentTheme.border,
                  fontSize: titleInputSize,
                },
              ]}
              placeholder="Note title"
              placeholderTextColor={currentTheme.subText}
            />

            <TextInput
              style={[
                styles.bodyInput,
                {
                  color: currentTheme.text,
                  backgroundColor: currentTheme.card,
                  borderColor: currentTheme.border,
                  fontSize: bodyFontSize,
                },
              ]}
              placeholder="Start writing your note..."
              placeholderTextColor={currentTheme.subText}
              multiline
              textAlignVertical="top"
            />
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    height: "100%",
    paddingHorizontal: 15,
    backgroundColor: "white",
  },

  header: {
    display: "flex",
    paddingTop: 45,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  addBtn: {
    backgroundColor: "#6563db",
    borderRadius: 50,
    padding: 5,
  },

  heading: {
    fontWeight: 700,
    fontSize: 28,
  },

  searchContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    borderWidth: 1,
    borderColor: "#ededf1",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 4,
    elevation: 1,
    backgroundColor: "white",
    marginTop: 35,
  },

  searchInput: {
    color: "#6f7281",
    width: "84%",
  },

  themeContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ededf1",
    borderRadius: 10,
    paddingHorizontal: 15,
    elevation: 1,
    backgroundColor: "white",
    marginTop: 15,
  },

  notesSection: {
    marginTop: 24,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 12,
  },

  listContent: {
    paddingBottom: 30,
  },

  noteCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },

  noteIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#EDE9FE",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  noteIcon: {
    fontSize: 22,
  },

  noteContent: {
    flex: 1,
  },

  noteTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },

  notePreview: {
    fontSize: 12,
    color: "#6B7280",
    lineHeight: 17,
    marginBottom: 6,
  },

  noteDate: {
    fontSize: 11,
    color: "#4B5563",
  },

  arrow: {
    fontSize: 28,
    color: "#111827",
    marginLeft: 8,
  },
  editorContainer: {
    flex: 1,
    paddingTop: 45,
    paddingHorizontal: 15,
  },

  editorHeader: {
    height: 170,
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: "#6563db",
    padding: 18,
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 24,
  },

  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },

  editorHeaderText: {
    color: "white",
    fontSize: 22,
    fontWeight: "700",
    marginTop: 5,
  },

  saveBtn: {
    backgroundColor: "white",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },

  saveBtnText: {
    color: "#6563db",
    fontWeight: "700",
  },

  titleInput: {
    fontSize: 26,
    fontWeight: "700",
    borderBottomWidth: 1,
    paddingBottom: 12,
    marginBottom: 18,
  },

  bodyInput: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    borderWidth: 1,
    borderRadius: 20,
    padding: 18,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    borderRadius: 24,
    padding: 18,
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
});
