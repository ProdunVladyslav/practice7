import Weather, { WeatherData } from '@/components/weather';
import SearchInput from '@/components/search-input';
import { Colors, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const WeatherScreen = () => {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'unspecified' ? 'light' : scheme];
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async () => {
    const trimmed = city.trim();
    if (!trimmed) return;

    Keyboard.dismiss();
    setLoading(true);
    setError('');
    setWeather(null);

    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(trimmed)}&count=1`
      );
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        setError('Місто не знайдено');
        setLoading(false);
        return;
      }

      const { latitude, longitude, name } = geoData.results[0];

      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
      );
      const weatherData = await weatherRes.json();
      const current = weatherData.current;

      if (!current) {
        setError('Не вдалося отримати дані погоди');
        setLoading(false);
        return;
      }

      setWeather({
        city: name,
        temperature: Math.round(current.temperature_2m),
        humidity: current.relative_humidity_2m,
        windSpeed: Math.round(current.wind_speed_10m),
        weatherCode: current.weather_code,
      });
    } catch {
      setError('Помилка з\'єднання. Перевірте інтернет.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Погода</Text>
      </View>

      <View style={styles.searchArea}>
        <SearchInput
          value={city}
          onChangeText={setCity}
          placeholder="Введіть назву міста..."
        />
        <TouchableOpacity
          style={[styles.searchButton, { backgroundColor: colors.text }]}
          onPress={fetchWeather}
          activeOpacity={0.8}
          disabled={loading}
        >
          <Text style={[styles.searchButtonText, { color: colors.background }]}>
            Шукати
          </Text>
        </TouchableOpacity>
      </View>

      {loading && (
        <View style={styles.centerArea}>
          <ActivityIndicator size="large" color={colors.text} />
          <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
            Завантаження...
          </Text>
        </View>
      )}

      {error ? (
        <View style={styles.centerArea}>
          <Text style={styles.errorEmoji}>⚠️</Text>
          <Text style={[styles.errorText, { color: colors.textSecondary }]}>
            {error}
          </Text>
        </View>
      ) : null}

      {!loading && !error && weather ? <Weather data={weather} /> : null}

      {!loading && !error && !weather ? (
        <View style={styles.centerArea}>
          <Text style={styles.placeholderEmoji}>🌍</Text>
          <Text style={[styles.placeholderText, { color: colors.textSecondary }]}>
            Введіть місто та натисніть «Шукати»
          </Text>
        </View>
      ) : null}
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
  searchArea: {
    paddingHorizontal: Spacing.three,
    marginBottom: Spacing.three,
  },
  searchButton: {
    width: '85%',
    alignSelf: 'center',
    paddingVertical: Spacing.two,
    borderRadius: Spacing.two,
    alignItems: 'center',
    marginTop: Spacing.one,
  },
  searchButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  centerArea: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: Spacing.six,
  },
  loadingText: {
    fontSize: 15,
    marginTop: Spacing.two,
  },
  errorEmoji: {
    fontSize: 48,
    marginBottom: Spacing.two,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: Spacing.four,
  },
  placeholderEmoji: {
    fontSize: 48,
    marginBottom: Spacing.two,
  },
  placeholderText: {
    fontSize: 15,
    textAlign: 'center',
    paddingHorizontal: Spacing.four,
  },
});

export default WeatherScreen;
