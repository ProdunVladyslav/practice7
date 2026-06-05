import Task, { TaskStatus, TaskType } from '@/components/task';
import TaskModal from '@/components/task_modal';
import Dropdown, { DropdownVariant } from '@/components/dropdown';
import { Colors, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const STORAGE_KEY = 'tasks';

const filterVariants: DropdownVariant[] = [
  { label: 'Усі', value: 'all' },
  { label: 'Заплановано', value: 'planned' },
  { label: 'У процесі', value: 'in-progress' },
  { label: 'Виконано', value: 'done' },
];

const statusLabel: Record<TaskStatus, string> = {
  planned: 'Заплановано',
  'in-progress': 'У процесі',
  done: 'Виконано',
};

const statusColor: Record<TaskStatus, string> = {
  planned: '#6200ee',
  'in-progress': '#ff9800',
  done: '#4caf50',
};

const TasksScreen = () => {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'unspecified' ? 'light' : scheme];
  const [modalVisible, setModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<TaskType | null>(null);
  const [tasks, setTasks] = useState<TaskType[]>([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const load = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) setTasks(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to load tasks', e);
      }
    };
    load();
  }, []);

  useEffect(() => {
    const save = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      } catch (e) {
        console.error('Failed to save tasks', e);
      }
    };
    save();
  }, [tasks]);

  const counts = useMemo(() => {
    const c = { planned: 0, 'in-progress': 0, done: 0 } as Record<TaskStatus, number>;
    tasks.forEach((t) => { c[t.status]++; });
    return c;
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    if (filter === 'all') return tasks;
    return tasks.filter((t) => t.status === filter);
  }, [tasks, filter]);

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (editingTask?.id === id) {
      setEditingTask(null);
      setModalVisible(false);
    }
  };

  const renderTaskItem = ({ item }: { item: TaskType }) => (
    <View style={{ marginBottom: Spacing.two }}>
      <Task
        task={item}
        onDelete={() => deleteTask(item.id)}
        onEdit={() => {
          setEditingTask(item);
          setModalVisible(true);
        }}
      />
    </View>
  );

  const statusKeys: TaskStatus[] = ['planned', 'in-progress', 'done'];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Завдання</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          {tasks.length} {tasks.length === 1 ? 'завдання' : 'завдань'}
        </Text>
      </View>

      <View style={styles.countsRow}>
        {statusKeys.map((key) => (
          <View
            key={key}
            style={[styles.countChip, { backgroundColor: colors.backgroundElement }]}
          >
            <View style={[styles.countDot, { backgroundColor: statusColor[key] }]} />
            <Text style={[styles.countLabel, { color: colors.textSecondary }]}>
              {statusLabel[key]}
            </Text>
            <Text style={[styles.countNumber, { color: colors.text }]}>
              {counts[key]}
            </Text>
          </View>
        ))}
      </View>

      <Dropdown
        variants={filterVariants}
        selectedValue={filter}
        onSelect={setFilter}
        placeholder="Фільтр за статусом"
      />

      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyEmoji, { color: colors.textSecondary }]}>
              📋
            </Text>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              {filter !== 'all' ? 'Немає завдань у цій категорії' : 'Немає завдань'}
            </Text>
            <Text
              style={[styles.emptySubtitle, { color: colors.textSecondary }]}
            >
              {filter !== 'all'
                ? 'Спробуйте інший фільтр'
                : 'Натисніть кнопку нижче, щоб створити перше завдання'}
            </Text>
          </View>
        }
        renderItem={renderTaskItem}
      />

      <TouchableOpacity
        activeOpacity={0.8}
        style={[styles.addButton, { backgroundColor: colors.text }]}
        onPress={() => {
          setEditingTask(null);
          setModalVisible(true);
        }}
      >
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>

      <TaskModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={(task) => {
          setTasks((prev) =>
            editingTask
              ? prev.map((t) => (t.id === task.id ? { ...task } : t))
              : [...prev, task],
          );
        }}
        taskId={editingTask?.id}
        initialTitle={editingTask?.title}
        initialDescription={editingTask?.description}
        initialStatus={editingTask?.status}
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
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 15,
    marginTop: Spacing.half,
  },
  countsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.three,
    marginBottom: Spacing.two,
  },
  countChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one + 2,
    marginHorizontal: Spacing.half,
    borderRadius: 20,
  },
  countDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: Spacing.one,
  },
  countLabel: {
    fontSize: 11,
    fontWeight: '500',
    flex: 1,
  },
  countNumber: {
    fontSize: 14,
    fontWeight: '700',
    marginLeft: Spacing.one,
  },
  list: {
    paddingTop: Spacing.two,
    paddingBottom: Spacing.six,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: Spacing.six,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: Spacing.two,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: Spacing.one,
  },
  emptySubtitle: {
    fontSize: 15,
    textAlign: 'center',
    paddingHorizontal: Spacing.four,
  },
  addButton: {
    position: 'absolute',
    bottom: Spacing.four,
    right: Spacing.four,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '300',
    marginTop: -2,
  },
});

export default TasksScreen;
