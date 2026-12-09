import { View, Text, StyleSheet } from 'react-native';
import { Link, Stack } from 'expo-router';
import { useTheme } from '../src/theme';

export default function NotFoundScreen() {
  const theme = useTheme();
  const font = { fontFamily: theme.fontFamily };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Stack.Screen options={{ title: 'Not found' }} />

      <Text
        style={[
          styles.code,
          font,
          { color: theme.primary, fontSize: theme.fontSize.code },
        ]}
      >
        404
      </Text>

      <Text
        style={[
          styles.title,
          font,
          { color: theme.text, fontSize: theme.fontSize.title },
        ]}
      >
        Page not found
      </Text>

      <Text
        style={[
          styles.description,
          font,
          { color: theme.muted, fontSize: theme.fontSize.medium },
        ]}
      >
        The page you are looking for does not exist.
      </Text>

      <Link
        href="/"
        replace
        style={[
          styles.button,
          styles.buttonText,
          font,
          {
            backgroundColor: theme.primary,
            color: theme.onPrimary,
            fontSize: theme.fontSize.medium,
          },
        ]}
      >
        Go to Home
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  code: {
    fontWeight: 'bold',
  },
  title: {
    fontWeight: 'bold',
    marginTop: 10,
  },
  description: {
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 25,
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
    overflow: 'hidden',
  },
  buttonText: {
    fontWeight: '600',
    textAlign: 'center',
  },
});