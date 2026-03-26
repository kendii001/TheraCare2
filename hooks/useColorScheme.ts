import { useColorScheme as useRNColorScheme } from 'react-native';

/**
 * useColorScheme
 * TheraCare is a dark-only app. Always returns 'dark'.
 * Hook is kept for future light-mode support.
 */
export function useColorScheme(): 'light' | 'dark' {
  const scheme = useRNColorScheme();
  return scheme ?? 'dark';
}

export default useColorScheme;
