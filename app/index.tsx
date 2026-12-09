
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Keyboard,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../src/theme';
import { RecentList } from '../src/components/RecentList';

export default function HomeScreen() {
  const [city, setCity] = useState('');
  const router = useRouter();
  const theme = useTheme();

  function handleSearch(cityName: string) {
    const trimmedCity = cityName.trim();

    if (!trimmedCity) {
      Alert.alert('Empty search', 'Please enter a city name.');
      return;
    }

    Keyboard.dismiss();
    setCity('');

    router.push({
      pathname: '/weather/[city]',
      params: { city: trimmedCity },
    });
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>
        Weather Forecast
      </Text>

      <Text style={[styles.subtitle, { color: theme.muted }]}>
        Find current weather in any city
      </Text>

      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: theme.card,
            color: theme.text,
            borderColor: theme.border,
          },
        ]}
        placeholder="Enter city name"
        placeholderTextColor={theme.muted}
        value={city}
        onChangeText={setCity}
        onSubmitEditing={() => handleSearch(city)}
        returnKeyType="search"
        autoCapitalize="words"
      />

      <Pressable
        style={[styles.button, { backgroundColor: theme.primary }]}
        onPress={() => handleSearch(city)}
      >
        <Text style={styles.buttonText}>Search</Text>
      </Pressable>

      <View style={styles.recentContainer}>
        <RecentList onSelect={handleSearch} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 14,
  },
  button: {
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
  recentContainer: {
    marginTop: 35,
  },
});
