import { useColorScheme } from 'react-native';

export const lightTheme = {
  background: '#EAF4FF',
  text: '#142D4E',
  primary: '#2563EB',
  card: '#FFFFFF',
  fontSize: 16,
  titleSize: 28,
  fontFamily: 'System',
};

export const darkTheme = {
  ...lightTheme,
  background: '#101827',
  text: '#F1F5F9',
  primary: '#60A5FA',
  card: '#1E293B',
};

export function useTheme() {
  const scheme = useColorScheme();
  return scheme === 'dark' ? darkTheme : lightTheme;
}