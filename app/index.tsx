import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Keyboard,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../src/theme';
import { RecentList } from '../src/components/RecentList';

export default function HomeScreen() {
  const [city, setCity] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();
  const theme = useTheme();

  function handleSearch(cityName: string) {
    const trimmedCity = cityName.trim();

    
    if (!trimmedCity) {
      setError('Please enter a city name.');
      return;
    }

    setError('');
    Keyboard.dismiss();
    setCity('');

    router.push({
      pathname: '/weather/[city]',
      params: { city: trimmedCity },
    });
  }

  const font = { fontFamily: theme.fontFamily };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text
        style={[
          styles.title,
          font,
          { color: theme.text, fontSize: theme.fontSize.title },
        ]}
      >
        Weather Forecast
      </Text>

      <Text
        style={[
          styles.subtitle,
          font,
          { color: theme.muted, fontSize: theme.fontSize.medium },
        ]}
      >
        Find current weather in any city
      </Text>

      <TextInput
        style={[
          styles.input,
          font,
          {
            backgroundColor: theme.card,
            color: theme.text,
            borderColor: error ? theme.error : theme.border,
            fontSize: theme.fontSize.medium,
          },
        ]}
        placeholder="Enter city name"
        placeholderTextColor={theme.muted}
        value={city}
        onChangeText={(text) => {
          setCity(text);
          if (error) setError('');
        }}
        onSubmitEditing={() => handleSearch(city)}
        returnKeyType="search"
        autoCapitalize="words"
      />

      {error ? (
        <Text
          style={[
            styles.error,
            font,
            { color: theme.error, fontSize: theme.fontSize.medium },
          ]}
        >
          {error}
        </Text>
      ) : null}

      <Pressable
        style={[styles.button, { backgroundColor: theme.primary }]}
        onPress={() => handleSearch(city)}
      >
        <Text
          style={[
            styles.buttonText,
            font,
            { color: theme.onPrimary, fontSize: theme.fontSize.medium },
          ]}
        >
          Search
        </Text>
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
    paddingTop: 40,
  },
  title: {
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 30,
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  error: {
    marginBottom: 8,
  },
  button: {
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 6,
  },
  buttonText: {
    fontWeight: '600',
  },
  recentContainer: {
    marginTop: 35,
  },
});