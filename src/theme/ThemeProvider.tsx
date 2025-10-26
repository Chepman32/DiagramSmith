import React, {useState, useEffect, useCallback, useMemo} from 'react';
import {Appearance, ColorSchemeName, StatusBar} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {ThemeContext, createTheme} from './ThemeContext';
import {ColorScheme} from './colors';

const THEME_STORAGE_KEY = '@DiagramSmith:colorScheme';

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({children}) => {
  const [colorScheme, setColorSchemeState] = useState<ColorScheme>(() => {
    const systemScheme = Appearance.getColorScheme();
    return systemScheme === 'dark' ? 'dark' : 'light';
  });

  // Load saved theme preference on mount
  useEffect(() => {
    const loadThemePreference = async () => {
      try {
        const saved = await AsyncStorage.getItem(THEME_STORAGE_KEY);
        if (saved === 'light' || saved === 'dark') {
          setColorSchemeState(saved);
        }
      } catch (error) {
        console.warn('Failed to load theme preference:', error);
      }
    };

    loadThemePreference();
  }, []);

  // Listen to system theme changes
  useEffect(() => {
    const subscription = Appearance.addChangeListener(({colorScheme: newScheme}) => {
      if (newScheme) {
        setColorSchemeState(newScheme === 'dark' ? 'dark' : 'light');
      }
    });

    return () => subscription.remove();
  }, []);

  // Update status bar when theme changes
  useEffect(() => {
    StatusBar.setBarStyle(colorScheme === 'dark' ? 'light-content' : 'dark-content', true);
  }, [colorScheme]);

  const setColorScheme = useCallback(async (scheme: ColorScheme) => {
    setColorSchemeState(scheme);
    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, scheme);
    } catch (error) {
      console.warn('Failed to save theme preference:', error);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    const newScheme = colorScheme === 'light' ? 'dark' : 'light';
    setColorScheme(newScheme);
  }, [colorScheme, setColorScheme]);

  const theme = useMemo(() => createTheme(colorScheme), [colorScheme]);

  const value = useMemo(
    () => ({
      ...theme,
      toggleTheme,
      setColorScheme,
    }),
    [theme, toggleTheme, setColorScheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};
