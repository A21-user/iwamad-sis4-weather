import { Pressable, StyleSheet, Text, View } from 'react-native'
import { useRecentSearches } from '../context/RecentSearchesContext'

type RecentListProps = {
  onSelect: (city: string) => void
}

export function RecentList({ onSelect }: RecentListProps) {
  const { recent, loading, remove } = useRecentSearches()

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Loading recent searches...</Text>
      </View>
    )
  }

  if (recent.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.empty}>No recent searches</Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recent searches</Text>

      {recent.map((city) => (
        <Pressable
          key={city}
          onPress={() => onSelect(city)}
          onLongPress={() => remove(city)}
          style={({ pressed }) => [
            styles.item,
            pressed && styles.itemPressed,
          ]}
        >
          <Text style={styles.city}>{city}</Text>
          <Text style={styles.hint}>
            Tap to search again • Long press to remove
          </Text>
        </Pressable>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  item: {
    padding: 14,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
  },
  itemPressed: {
    opacity: 0.6,
  },
  city: {
    fontSize: 16,
    fontWeight: '600',
  },
  hint: {
    marginTop: 4,
    fontSize: 12,
    opacity: 0.6,
  },
  empty: {
    opacity: 0.6,
  },
})