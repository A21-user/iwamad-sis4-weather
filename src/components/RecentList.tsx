
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useRecentSearches } from '../storage/RecentSearchesContext';
import { useTheme } from '../theme';

type RecentListProps = {
  onSelect?: (city: string) => void;
};

export function RecentList({ onSelect }: RecentListProps) {
  const router = useRouter();
  const theme = useTheme();
  const { recent, loading, remove } = useRecentSearches();

  function handleSelect(city: string) {
    if (onSelect) {
      onSelect(city);
      return;
    }

    router.push({
      pathname: '/weather/[city]',
      params: { city },
    });
  }

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={{ color: theme.muted }}>
          Loading recent searches...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: theme.text }]}>
        Recent searches
      </Text>

      {recent.length === 0 ? (
        <Text style={{ color: theme.muted }}>
          Search for a city to see it here.
        </Text>
      ) : (
        <>
          <Text style={[styles.hint, { color: theme.muted }]}>
            Tap to search again · Long press to remove
          </Text>

          {recent.map((city) => (
            <Pressable
              key={city}
              onPress={() => handleSelect(city)}
              onLongPress={() => void remove(city)}
              style={({ pressed }) => [
                styles.item,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border,
                },
                pressed && styles.itemPressed,
              ]}
            >
              <Text style={[styles.city, { color: theme.text }]}>
                {city}
              </Text>
            </Pressable>
          ))}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  hint: {
    fontSize: 13,
  },
  item: {
    padding: 14,
    borderWidth: 1,
    borderRadius: 10,
  },
  itemPressed: {
    opacity: 0.6,
  },
  city: {
    fontSize: 16,
    fontWeight: '600',
  },
});
