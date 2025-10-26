import React, {createContext, useContext} from 'react';
import {Colors, ColorScheme, ThemeColors} from './colors';
import {Typography} from './typography';
import {Spacing} from './spacing';

export interface Theme {
  colors: ThemeColors;
  typography: typeof Typography;
  spacing: typeof Spacing;
  colorScheme: ColorScheme;
}

export interface ThemeContextValue extends Theme {
  toggleTheme: () => void;
  setColorScheme: (scheme: ColorScheme) => void;
}

export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const createTheme = (colorScheme: ColorScheme): Theme => {
  return {
    colors: Colors[colorScheme],
    typography: Typography,
    spacing: Spacing,
    colorScheme,
  };
};
