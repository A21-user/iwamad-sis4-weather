import { Platform, useColorScheme } from 'react-native';

export const lightTheme = {
  background: '#EAF4FF',
  text: '#142D4E',
  primary: '#2563EB',
  onPrimary: '#FFFFFF',
  card: '#FFFFFF',
  muted: '#64748B',
  border: '#CBD5E1',
  error: '#B91C1C',
  fontSize: {
    small: 12,
    medium: 16,
    large: 20,
    title: 28,
    temperature: 64,
    code: 72,
  },
  fontFamily: Platform.select({
    web: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    default: 'System',
  }),
};

export type Theme = typeof lightTheme;

export const darkTheme: Theme = {
  ...lightTheme,
  background: '#101827',
  text: '#F1F5F9',
  primary: '#60A5FA',
  onPrimary: '#0B1220',
  card: '#1E293B',
  muted: '#94A3B8',
  border: '#334155',
  error: '#FCA5A5',
};

export function useTheme(): Theme {
  const scheme = useColorScheme();
  return scheme === 'dark' ? darkTheme : lightTheme;
}