import { describe, expect, test } from 'vitest'
import { describeWeather } from './describeWeather'
import { addRecent, removeRecent } from './recentSearches'

describe('describeWeather', () => {
  test('returns Clear for code 0', () => {
    expect(describeWeather(0)).toBe('Clear')
  })

  test('returns Rain for code 61', () => {
    expect(describeWeather(61)).toBe('Rain')
  })

  test('returns Thunderstorm for code 95', () => {
    expect(describeWeather(95)).toBe('Thunderstorm')
  })
})

describe('addRecent', () => {
  test('adds a city to the beginning and removes duplicates', () => {
    expect(addRecent(['Astana', 'Almaty'], 'almaty')).toEqual([
      'almaty',
      'Astana',
    ])
  })

  test('keeps at most five cities', () => {
    expect(
      addRecent(
        ['Almaty', 'Astana', 'Shymkent', 'Taraz', 'Aktau'],
        'Kostanay',
      ),
    ).toEqual([
      'Kostanay',
      'Almaty',
      'Astana',
      'Shymkent',
      'Taraz',
    ])
  })
})

describe('removeRecent', () => {
  test('removes a city ignoring letter case', () => {
    expect(removeRecent(['Almaty', 'Astana'], 'ALMATY')).toEqual([
      'Astana',
    ])
  })
})