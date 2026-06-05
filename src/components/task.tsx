import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors, Spacing } from '@/constants/theme';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export type TaskStatus = 'planned' | 'in-progress' | 'done';

export type TaskType = {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: string;
};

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

type TaskProps = {
  task: TaskType;
  onEdit?: () => void;
  onDelete?: () => void;
};

const Task = ({ task, onEdit, onDelete }: TaskProps) => {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'unspecified' ? 'light' : scheme];

  return (
    <TouchableOpacity
      onPress={onEdit}
      activeOpacity={0.8}
      style={[styles.card, { backgroundColor: colors.backgroundElement }]}
    >
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
            {task.title}
          </Text>
          <View style={[styles.badge, { backgroundColor: statusColor[task.status] }]}>
            <Text style={styles.badgeText}>{statusLabel[task.status]}</Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={onDelete}
          activeOpacity={0.7}
          style={styles.deleteButton}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={{ fontSize: 18, color: '#e53935' }}>🗑️</Text>
        </TouchableOpacity>
      </View>

      {task.description ? (
        <Text style={[styles.description, { color: colors.textSecondary }]} numberOfLines={3}>
          {task.description}
        </Text>
      ) : null}

      <Text style={[styles.date, { color: colors.textSecondary }]}>
        {task.createdAt}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 0,
    padding: Spacing.three,
    marginBottom: Spacing.two,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    width: '85%',
    alignSelf: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.two,
  },
  headerLeft: {
    flex: 1,
    marginRight: Spacing.two,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: Spacing.one,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.half,
    borderRadius: 12,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: Spacing.two,
  },
  date: {
    fontSize: 12,
    fontWeight: '500',
  },
  deleteButton: {
    paddingHorizontal: Spacing.one,
    paddingVertical: Spacing.one,
    borderRadius: 8,
  },
});

export default Task;
