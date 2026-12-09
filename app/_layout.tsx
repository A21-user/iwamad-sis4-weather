import { Stack } from 'expo-router'
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import { RecentSearchesProvider } from '../src/storage/RecentSearchesContext'

const queryClient = new QueryClient()

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <RecentSearchesProvider>
        <Stack />
      </RecentSearchesProvider>
    </QueryClientProvider>
  )
}