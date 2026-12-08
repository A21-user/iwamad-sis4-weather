import { Pressable, StyleSheet, Text, View } from 'react-native'
import { useRouter } from 'expo-router'
import { useRecentSearches } from '../storage/RecentSearchesContext'

export function RecentList() {
  const router = useRouter()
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
        <Text style={styles.title}>Recent searches</Text>
        <Text style={styles.hint}>
          Search for a city to see it here.
        </Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recent searches</Text>

      <Text style={styles.hint}>
        Tap to search again • Long press to remove
      </Text>

      {recent.map((city) => (
        <Pressable
          key={city}
          onPress={() =>
            router.push({
              pathname: '/',
              params: { city },
            })
          }
          onLongPress={() => {
            void remove(city)
          }}
          style={({ pressed }) => [
            styles.item,
            pressed && styles.itemPressed,
          ]}
        >
          <Text style={styles.city}>{city}</Text>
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
    marginBottom: 2,
  },
  hint: {
    fontSize: 13,
    opacity: 0.6,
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
})