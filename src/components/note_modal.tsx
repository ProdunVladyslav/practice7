import * as Crypto from "expo-crypto";
import { useEffect, useState } from "react";
import {
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

type NoteModalProps = {
  visible: boolean;
  onClose: () => void;
  onSave: (note: {
    id: string;
    title: string;
    content: string;
    date_time: string;
  }) => void;
  // if passed → edit mode, if not → create mode
  noteId?: string;
  initialTitle?: string;
  initialContent?: string;
};

const NoteModal = ({
  visible,
  onClose,
  onSave,
  noteId,
  initialTitle = "",
  initialContent = "",
}: NoteModalProps) => {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);

  // reset fields when modal opens with new data
  useEffect(() => {
    setTitle(initialTitle);
    setContent(initialContent);
  }, [visible]);

  const handleSave = async () => {
    if (!title.trim() || !content.trim()) return;

    let id: string | undefined = noteId ?? undefined;

    if (!id) {
      try {
        // prefer expo-crypto if available
        if (typeof (Crypto as any).randomUUID === 'function') {
          id = await (Crypto as any).randomUUID();
        } else if (typeof (globalThis as any).crypto?.randomUUID === 'function') {
          id = (globalThis as any).crypto.randomUUID();
        } else {
          // fallback stable-ish id
          id = 'note-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
        }
      } catch (e) {
        id = 'note-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      }
    }

    const date_time = new Date().toISOString().split("T")[0];

    onSave({ id: id!, title, content, date_time });
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.heading}>
            {noteId ? "Edit Note" : "New Note"}
          </Text>

          <Text style={styles.label}>Title</Text>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder="Note title..."
          />

          <Text style={styles.label}>Content</Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            value={content}
            onChangeText={setContent}
            placeholder="Write something..."
            multiline
            numberOfLines={5}
            textAlignVertical="top"
          />

          <View style={styles.actions}>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 24,
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    color: "#666",
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    fontSize: 15,
    marginBottom: 12,
  },
  textarea: {
    height: 120,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
    marginTop: 4,
  },
  cancelButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  cancelText: {
    color: "#666",
    fontWeight: "600",
  },
  saveButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: "#6200ee",
  },
  saveText: {
    color: "#fff",
    fontWeight: "600",
  },
});

export default NoteModal;
