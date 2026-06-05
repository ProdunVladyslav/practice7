import * as Crypto from 'expo-crypto';
import { useEffect, useState } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Dropdown, { DropdownVariant } from '@/components/dropdown';
import { TaskStatus } from '@/components/task';

const statusVariants: DropdownVariant[] = [
  { label: 'Заплановано', value: 'planned' },
  { label: 'У процесі', value: 'in-progress' },
  { label: 'Виконано', value: 'done' },
];

type TaskModalProps = {
  visible: boolean;
  onClose: () => void;
  onSave: (task: {
    id: string;
    title: string;
    description: string;
    status: TaskStatus;
    createdAt: string;
  }) => void;
  taskId?: string;
  initialTitle?: string;
  initialDescription?: string;
  initialStatus?: TaskStatus;
};

const TaskModal = ({
  visible,
  onClose,
  onSave,
  taskId,
  initialTitle = '',
  initialDescription = '',
  initialStatus = 'planned',
}: TaskModalProps) => {
  const [title, setTitle] = useState(initialTitle);
  const [description, setDescription] = useState(initialDescription);
  const [status, setStatus] = useState<TaskStatus>(initialStatus);

  useEffect(() => {
    setTitle(initialTitle);
    setDescription(initialDescription);
    setStatus(initialStatus);
  }, [visible]);

  const handleSave = async () => {
    if (!title.trim()) return;

    let id: string | undefined = taskId ?? undefined;

    if (!id) {
      try {
        if (typeof (Crypto as any).randomUUID === 'function') {
          id = await (Crypto as any).randomUUID();
        } else if (typeof (globalThis as any).crypto?.randomUUID === 'function') {
          id = (globalThis as any).crypto.randomUUID();
        } else {
          id = 'task-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
        }
      } catch {
        id = 'task-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      }
    }

    const createdAt = new Date().toISOString().split('T')[0];

    onSave({ id: id!, title, description, status, createdAt });
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.heading}>
            {taskId ? 'Редагувати завдання' : 'Нове завдання'}
          </Text>

          <Text style={styles.label}>Назва</Text>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder="Назва завдання..."
          />

          <Text style={styles.label}>Опис</Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            value={description}
            onChangeText={setDescription}
            placeholder="Опишіть завдання..."
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />

          <Text style={styles.label}>Статус</Text>
          <View style={styles.dropdownWrap}>
            <Dropdown
              variants={statusVariants}
              selectedValue={status}
              onSelect={(v) => setStatus(v as TaskStatus)}
              placeholder="Оберіть статус"
            />
          </View>

          <View style={styles.actions}>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelText}>Скасувати</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveText}>Зберегти</Text>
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
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    color: '#666',
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    fontSize: 15,
    marginBottom: 12,
  },
  textarea: {
    height: 100,
  },
  dropdownWrap: {
    marginBottom: 12,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 4,
  },
  cancelButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  cancelText: {
    color: '#666',
    fontWeight: '600',
  },
  saveButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#6200ee',
  },
  saveText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default TaskModal;
