import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors, Spacing } from '@/constants/theme';
import { StyleSheet, Text, View } from 'react-native';

export type WeatherData = {
  city: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
};

const weatherDescriptions: Record<number, string> = {
  0: 'Ясно',
  1: 'Переважно ясно',
  2: 'Хмарно з проясненнями',
  3: 'Хмарно',
  45: 'Туман',
  48: 'Туман із інеєм',
  51: 'Легка мряка',
  53: 'Помірна мряка',
  55: 'Сильна мряка',
  61: 'Невеликий дощ',
  63: 'Помірний дощ',
  65: 'Сильний дощ',
  71: 'Невеликий сніг',
  73: 'Помірний сніг',
  75: 'Сильний сніг',
  80: 'Невеликий зливовий дощ',
  81: 'Помірний зливовий дощ',
  82: 'Сильний зливовий дощ',
  95: 'Гроза',
  96: 'Гроза з градом',
  99: 'Гроза з сильним градом',
};

const weatherEmoji: Record<number, string> = {
  0: '☀️',
  1: '🌤️',
  2: '⛅',
  3: '☁️',
  45: '🌫️',
  48: '🌫️',
  51: '🌦️',
  53: '🌦️',
  55: '🌧️',
  61: '🌧️',
  63: '🌧️',
  65: '🌧️',
  71: '🌨️',
  73: '🌨️',
  75: '❄️',
  80: '🌧️',
  81: '🌧️',
  82: '⛈️',
  95: '⛈️',
  96: '⛈️',
  99: '⛈️',
};

function getDescription(code: number): string {
  return weatherDescriptions[code] ?? 'Невідомо';
}

function getEmoji(code: number): string {
  return weatherEmoji[code] ?? '🌍';
}

type WeatherProps = {
  data: WeatherData;
};

const Weather = ({ data }: WeatherProps) => {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'unspecified' ? 'light' : scheme];

  const rows = [
    { label: 'Температура', value: `${data.temperature}°C` },
    { label: 'Вологість', value: `${data.humidity}%` },
    { label: 'Швидкість вітру', value: `${data.windSpeed} км/г` },
  ];

  return (
    <View style={[styles.card, { backgroundColor: colors.backgroundElement }]}>
      <View style={styles.header}>
        <Text style={styles.emoji}>{getEmoji(data.weatherCode)}</Text>
        <View>
          <Text style={[styles.city, { color: colors.text }]}>{data.city}</Text>
          <Text style={[styles.condition, { color: colors.textSecondary }]}>
            {getDescription(data.weatherCode)}
          </Text>
        </View>
      </View>

      <View style={styles.rows}>
        {rows.map((row) => (
          <View key={row.label} style={styles.row}>
            <Text style={[styles.rowLabel, { color: colors.textSecondary }]}>
              {row.label}
            </Text>
            <Text style={[styles.rowValue, { color: colors.text }]}>
              {row.value}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '85%',
    alignSelf: 'center',
    padding: Spacing.three,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.three,
  },
  emoji: {
    fontSize: 48,
    marginRight: Spacing.three,
  },
  city: {
    fontSize: 22,
    fontWeight: '700',
  },
  condition: {
    fontSize: 15,
    marginTop: Spacing.half,
  },
  rows: {
    gap: Spacing.two,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.one,
  },
  rowLabel: {
    fontSize: 15,
  },
  rowValue: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default Weather;
