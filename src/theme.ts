
import { useColorScheme } from 'react-native';

export const lightTheme = {
  background: '#EAF4FF',
  text: '#142D4E',
  primary: '#2563EB',
  card: '#FFFFFF',
  muted: '#64748B',
  border: '#CBD5E1',
  fontSize: {
    small: 12,
    medium: 16,
    large: 20,
    title: 28,
  },
  fontFamily: 'System',
};

export const darkTheme = {
  ...lightTheme,
  background: '#101827',
  text: '#F1F5F9',
  primary: '#60A5FA',
  card: '#1E293B',
  muted: '#94A3B8',
  border: '#334155',
};

export function useTheme() {
  const scheme = useColorScheme();
  return scheme === 'dark' ? darkTheme : lightTheme;
}
