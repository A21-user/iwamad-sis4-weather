
import { useCallback, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Pressable,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCityWeather } from '../../src/api/useWeather';
import { describeWeather } from '../../src/lib/describeWeather';
import { useTheme } from '../../src/theme';
import { useRecentSearches } from '../../src/storage/RecentSearchesContext';

export default function WeatherScreen() {
  const { city } = useLocalSearchParams<{ city: string }>();
  const router = useRouter();
  const theme = useTheme();
  const { add } = useRecentSearches();

  const {
    data,
    error,
    isLoading,
    isRefetching,
    refetch,
  } = useCityWeather(city);

  useEffect(() => {
    if (data?.city.name) {
      add(data.city.name);
    }
  }, [data?.city.name, add]);

  const handleRefresh = useCallback(() => {
    void refetch();
  }, [refetch]);

  if (isLoading) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.primary} />
        <Text style={[styles.message, { color: theme.text }]}>
          Loading weather...
        </Text>
      </View>
    );
  }

  if (error) {
    const message =
      error.message === 'City not found'
        ? 'City not found. Check the city name.'
        : 'Could not load the weather. Check your connection.';

    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <Text style={[styles.error, { color: theme.text }]}>
          {message}
        </Text>

        <Pressable
          style={[styles.button, { backgroundColor: theme.primary }]}
          onPress={() => void refetch()}
        >
          <Text style={styles.buttonText}>Retry</Text>
        </Pressable>

        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={{ color: theme.primary }}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  if (!data) return null;

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { backgroundColor: theme.background },
      ]}
      refreshControl={
        <RefreshControl
          refreshing={isRefetching}
          onRefresh={handleRefresh}
          tintColor={theme.primary}
        />
      }
    >
      <Text style={[styles.city, { color: theme.text }]}>
        {data.city.name}
      </Text>

      <Text style={[styles.temperature, { color: theme.primary }]}>
        {Math.round(data.weather.temperature_2m)}°C
      </Text>

      <Text style={[styles.condition, { color: theme.text }]}>
        {describeWeather(data.weather.weather_code)}
      </Text>

      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <Text style={[styles.label, { color: theme.muted }]}>
          Humidity
        </Text>
        <Text style={[styles.value, { color: theme.text }]}>
          {data.weather.relative_humidity_2m}%
        </Text>
      </View>

      <Pressable
        style={[styles.button, { backgroundColor: theme.primary }]}
        onPress={() => router.back()}
      >
        <Text style={styles.buttonText}>Back</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  city: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  temperature: {
    fontSize: 64,
    fontWeight: 'bold',
  },
  condition: {
    fontSize: 20,
    marginBottom: 32,
  },
  card: {
    width: '100%',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 30,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  value: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  message: {
    marginTop: 12,
    fontSize: 16,
  },
  error: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  backButton: {
    marginTop: 20,
    padding: 10,
  },
});
