import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { addRecent, removeRecent } from '../lib/recentSearches'
import { loadRecent, saveRecent } from './recentStore'

type RecentSearchesContextValue = {
  recent: string[]
  loading: boolean
  add: (city: string) => Promise<void>
  remove: (city: string) => Promise<void>
}

const RecentSearchesContext =
  createContext<RecentSearchesContextValue | null>(null)

export function RecentSearchesProvider({
  children,
}: {
  children: ReactNode
}) {
  const [recent, setRecent] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadRecent()
      .then(setRecent)
      .finally(() => setLoading(false))
  }, [])

  async function add(city: string) {
    setRecent((prev) => {
      const next = addRecent(prev, city)
      void saveRecent(next)
      return next
    })
  }

  async function remove(city: string) {
    setRecent((prev) => {
      const next = removeRecent(prev, city)
      void saveRecent(next)
      return next
    })
  }

  return (
    <RecentSearchesContext.Provider
      value={{
        recent,
        loading,
        add,
        remove,
      }}
    >
      {children}
    </RecentSearchesContext.Provider>
  )
}

export function useRecentSearches() {
  const context = useContext(RecentSearchesContext)

  if (!context) {
    throw new Error(
      'useRecentSearches must be used inside RecentSearchesProvider',
    )
  }

  return context
}