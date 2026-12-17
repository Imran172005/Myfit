import { darkColors, lightColors, ThemeColors } from './colors';
import { Spacing, BorderRadius, Typography } from './spacing';

export const Theme = {
  colors: darkColors,
  spacing: Spacing,
  borderRadius: BorderRadius,
  typography: Typography,
};

export function getTheme(mode: 'dark' | 'light' = 'dark') {
  return {
    ...Theme,
    colors: mode === 'dark' ? darkColors : lightColors,
    isDark: mode === 'dark',
  };
}
