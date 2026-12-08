import AsyncStorage from '@react-native-async-storage/async-storage'

const RECENT_KEY = '@iwamad/recent-searches'
const MAX_RECENT = 5

export async function loadRecent(): Promise<string[]> {
  try {
    const stored = await AsyncStorage.getItem(RECENT_KEY)

    if (!stored) {
      return []
    }

    const parsed: unknown = JSON.parse(stored)

    if (!Array.isArray(parsed)) {
      return []
    }

    return parsed
      .filter((item): item is string => typeof item === 'string')
      .slice(0, MAX_RECENT)
  } catch {
    return []
  }
}

export async function saveRecent(
  cities: string[],
): Promise<void> {
  await AsyncStorage.setItem(
    RECENT_KEY,
    JSON.stringify(cities.slice(0, MAX_RECENT)),
  )
}