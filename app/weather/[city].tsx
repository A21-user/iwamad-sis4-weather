import { useEffect, type ReactNode } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Pressable,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useCityWeather } from '../../src/api/useWeather';
import { describeWeather } from '../../src/lib/describeWeather';
import { useTheme } from '../../src/theme';
import { useRecentSearches } from '../../src/storage/RecentSearchesContext';

export default function WeatherScreen() {
  const { city } = useLocalSearchParams<{ city: string }>();
  const cityName = city ?? '';
  const router = useRouter();
  const theme = useTheme();
  const { add } = useRecentSearches();

  const { data, error, isLoading, isRefetching, refetch } =
    useCityWeather(cityName);

  // Only a city that was found is saved, under the name Open-Meteo gives it.
  // Depends on [data] only: `add` is a new function on every render of the provider.
  useEffect(() => {
    if (data) add(data.city.name);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  const font = { fontFamily: theme.fontFamily };
  const header = <Stack.Screen options={{ title: data?.city.name ?? cityName }} />;

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }

  // A plain function (not a component), so the screen is not remounted on every render.
  function centered(children: ReactNode) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        {header}
        {children}
      </View>
    );
  }

  const buttonText = [
    styles.buttonText,
    font,
    { color: theme.onPrimary, fontSize: theme.fontSize.medium },
  ];
  const linkText = [font, { color: theme.primary, fontSize: theme.fontSize.medium }];

  if (isLoading) {
    return centered(
      <>
        <ActivityIndicator size="large" color={theme.primary} />
        <Text
          style={[
            styles.message,
            font,
            { color: theme.text, fontSize: theme.fontSize.medium },
          ]}
        >
          Loading weather
        </Text>
      </>
    );
  }

  if (error) {
    const notFound = error.message === 'City not found';

    return centered(
      <>
        <Text
          style={[
            styles.error,
            font,
            { color: theme.error, fontSize: theme.fontSize.large },
          ]}
        >
          {notFound ? 'City not found' : 'Could not load the weather'}
        </Text>

        <Text
          style={[
            styles.hint,
            font,
            { color: theme.muted, fontSize: theme.fontSize.medium },
          ]}
        >
          {notFound
            ? `There is no city called "${cityName}".`
            : 'Check your connection and try again.'}
        </Text>

        {notFound ? null : (
          <Pressable
            style={[styles.button, { backgroundColor: theme.primary }]}
            onPress={() => void refetch()}
          >
            <Text style={buttonText}>Retry</Text>
          </Pressable>
        )}

        <Pressable onPress={goBack} style={styles.backButton}>
          <Text style={linkText}>Back to search</Text>
        </Pressable>
      </>
    );
  }

  if (!data) return null;

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={styles.container}
      refreshControl={
        <RefreshControl
          refreshing={isRefetching}
          onRefresh={() => void refetch()}
          tintColor={theme.primary}
          colors={[theme.primary]}
        />
      }
    >
      {header}

      <Text
        style={[
          styles.city,
          font,
          { color: theme.text, fontSize: theme.fontSize.title },
        ]}
      >
        {data.city.name}
      </Text>

      <Text
        style={[
          styles.temperature,
          font,
          { color: theme.primary, fontSize: theme.fontSize.temperature },
        ]}
      >
        {Math.round(data.weather.temperature_2m)}°C
      </Text>

      <Text
        style={[
          styles.condition,
          font,
          { color: theme.text, fontSize: theme.fontSize.large },
        ]}
      >
        {describeWeather(data.weather.weather_code)}
      </Text>

      <View
        style={[
          styles.card,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <Text
          style={[
            styles.label,
            font,
            { color: theme.muted, fontSize: theme.fontSize.medium },
          ]}
        >
          Humidity
        </Text>
        <Text
          style={[
            styles.value,
            font,
            { color: theme.text, fontSize: theme.fontSize.title },
          ]}
        >
          {data.weather.relative_humidity_2m}%
        </Text>
      </View>

      <Pressable
        style={[styles.button, { backgroundColor: theme.primary }]}
        onPress={goBack}
      >
        <Text style={buttonText}>Back</Text>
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
    fontWeight: 'bold',
    marginBottom: 20,
  },
  temperature: {
    fontWeight: 'bold',
  },
  condition: {
    marginBottom: 32,
  },
  card: {
    width: '100%',
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: 30,
  },
  label: {
    marginBottom: 8,
  },
  value: {
    fontWeight: 'bold',
  },
  message: {
    marginTop: 12,
  },
  error: {
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  hint: {
    textAlign: 'center',
    marginBottom: 24,
  },
  button: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontWeight: '600',
  },
  backButton: {
    marginTop: 20,
    padding: 10,
  },
});