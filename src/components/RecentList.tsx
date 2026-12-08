import { Pressable, StyleSheet, Text, View } from 'react-native'
import { useRouter } from 'expo-router'
import { useRecentSearches } from '../storage/RecentSearchesContext'
import { useTheme } from '../theme'

type RecentListProps = {
  onSelect?: (city: string) => void
}

export function RecentList({ onSelect }: RecentListProps) {
  const router = useRouter()
  const theme = useTheme()
  const { recent, loading, remove } = useRecentSearches()

  if (loading) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: theme.background },
        ]}
      >
        <Text
          style={[
            styles.text,
            {
              color: theme.text,
              fontSize: theme.fontSize.medium,
              fontFamily: theme.fontFamily,
            },
          ]}
        >
          Loading recent searches...
        </Text>
      </View>
    )
  }

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.background },
      ]}
    >
      <Text
        style={[
          styles.title,
          {
            color: theme.text,
            fontSize: theme.fontSize.title,
            fontFamily: theme.fontFamily,
          },
        ]}
      >
        Recent searches
      </Text>

      <Text
        style={[
          styles.hint,
          {
            color: theme.muted,
            fontSize: theme.fontSize.small,
            fontFamily: theme.fontFamily,
          },
        ]}
      >
        Tap to search again • Long press to remove
      </Text>

      {recent.map((city) => (
        <Pressable
          key={city}
          onPress={() => {
            if (onSelect) {
              onSelect(city)
            } else {
              router.push({
                pathname: '/weather/[city]',
                params: { city },
              })
            }
          }}
          onLongPress={() => {
            void remove(city)
          }}
          style={({ pressed }) => [
            styles.item,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
            },
            pressed && styles.itemPressed,
          ]}
        >
          <Text
            style={[
              styles.city,
              {
                color: theme.text,
                fontSize: theme.fontSize.medium,
                fontFamily: theme.fontFamily,
              },
            ]}
          >
            {city}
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
    fontWeight: '700',
    marginBottom: 2,
  },
  hint: {
    marginBottom: 4,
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
    fontWeight: '600',
  },
  text: {
    opacity: 0.9,
  },
})