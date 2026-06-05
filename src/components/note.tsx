import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors, Spacing } from '@/constants/theme';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type NoteProps = {
  title: string;
  content: string;
  date_time: string;
  onDelete?: () => void;
  onPress?: () => void;
};

const Note = ({ title, content, date_time, onDelete, onPress }: NoteProps) => {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'unspecified' ? 'light' : scheme];

  return (
    <TouchableOpacity 
      onPress={onPress} 
      activeOpacity={0.8} 
      style={[styles.card, { backgroundColor: colors.backgroundElement }]}
    >
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
            {title}
          </Text>
          <Text style={[styles.date, { color: colors.textSecondary }]}>
            {date_time}
          </Text>
        </View>
        <TouchableOpacity
          onPress={onDelete}
          activeOpacity={0.7}
          style={styles.deleteButton}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          accessibilityLabel="Delete note"
        >
          <Text style={{ fontSize: 18, color: '#e53935' }}>🗑️</Text>
        </TouchableOpacity>
      </View>
      
      <Text 
        style={[styles.content, { color: colors.textSecondary }]} 
        numberOfLines={undefined}
      >
        {content}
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
    marginBottom: Spacing.half,
  },
  date: {
    fontSize: 12,
    fontWeight: '500',
  },
  content: {
    fontSize: 15,
    lineHeight: 22,
  },
  deleteButton: {
    paddingHorizontal: Spacing.one,
    paddingVertical: Spacing.one,
    borderRadius: 8,
  },
});

export default Note;
