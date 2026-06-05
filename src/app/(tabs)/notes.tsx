import Note from "@/components/note";
import NoteModal from "@/components/note_modal";
import SearchInput from "@/components/search-input";
import { Colors, Spacing } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useMemo, useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export type NoteType = {
  id: string;
  title: string;
  content: string;
  date_time: string;
};

const STORAGE_KEY = "notes";

const NotesScreen = () => {
  const scheme = useColorScheme();
  const colors = Colors[scheme === "unspecified" ? "light" : scheme];
  const [modalVisible, setModalVisible] = useState(false);
  const [editingNote, setEditingNote] = useState<NoteType | null>(null);
  const [notes, setNotes] = useState<NoteType[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  // load notes on mount
  useEffect(() => {
    const load = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) setNotes(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to load notes", e);
      }
    };
    load();
  }, []);

  // save whenever notes change
  useEffect(() => {
    const save = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
      } catch (e) {
        console.error("Failed to save notes", e);
      }
    };
    save();
  }, [notes]);

  const filteredNotes = useMemo(() => {
    if (!searchQuery.trim()) return notes;
    const query = searchQuery.toLowerCase();
    return notes.filter(
      (note) =>
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query),
    );
  }, [notes, searchQuery]);

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    // if the deleted note was being edited, close modal
    if (editingNote?.id === id) {
      setEditingNote(null);
      setModalVisible(false);
    }
  };

  const renderNoteItem = ({ item }: { item: NoteType }) => (
    <View style={{ marginBottom: Spacing.two }}>
      <Note
        title={item.title}
        content={item.content}
        date_time={item.date_time}
        onDelete={() => deleteNote(item.id)}
        onPress={() => {
          setEditingNote(item);
          setModalVisible(true);
        }}
      />
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Notes</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          {notes.length} {notes.length === 1 ? "note" : "notes"}
        </Text>
      </View>

      <View style={styles.searchContainer}>
        <SearchInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search by title or content..."
          resultCount={searchQuery.trim() ? filteredNotes.length : undefined}
        />
      </View>

      <FlatList
        data={filteredNotes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyEmoji, { color: colors.textSecondary }]}>
              {searchQuery.trim() ? "🔍" : "📝"}
            </Text>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              {searchQuery.trim() ? "No matches found" : "No notes yet"}
            </Text>
            <Text
              style={[styles.emptySubtitle, { color: colors.textSecondary }]}
            >
              {searchQuery.trim()
                ? `No notes match "${searchQuery}"`
                : "Tap the button below to create your first note"}
            </Text>
          </View>
        }
        renderItem={renderNoteItem}
      />

      <TouchableOpacity
        activeOpacity={0.8}
        style={[styles.addButton, { backgroundColor: colors.text }]}
        onPress={() => {
          setEditingNote(null);
          setModalVisible(true);
        }}
      >
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>

      <NoteModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={(note) => {
          setNotes((prev) =>
            editingNote
              ? prev.map((n) => (n.id === note.id ? note : n))
              : [...prev, note],
          );
          // clear search so newly created notes are visible immediately
          setSearchQuery("");
        }}
        noteId={editingNote?.id}
        initialTitle={editingNote?.title}
        initialContent={editingNote?.content}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.four,
    paddingBottom: Spacing.two,
  },
  title: {
    fontSize: 34,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 15,
    marginTop: Spacing.half,
  },
  searchContainer: {
    paddingHorizontal: Spacing.three,
  },
  list: {
    padding: Spacing.three,
    paddingBottom: Spacing.six,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: Spacing.six,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: Spacing.two,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: Spacing.one,
  },
  emptySubtitle: {
    fontSize: 15,
    textAlign: "center",
    paddingHorizontal: Spacing.four,
  },
  addButton: {
    position: "absolute",
    bottom: Spacing.four,
    right: Spacing.four,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "300",
    marginTop: -2,
  },
});

export default NotesScreen;
