/**
 * Color System for DiagramSmith
 * Based on SDD Section 5: Visual System
 * Accessible palette with light/dark variants and semantic colors
 */

export const Colors = {
  light: {
    // Primary palette
    primary: '#007AFF',
    primaryDark: '#0051D5',
    primaryLight: '#4CA6FF',

    // Background colors
    background: '#FFFFFF',
    backgroundSecondary: '#F2F2F7',
    backgroundTertiary: '#E5E5EA',

    // Surface colors
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',

    // Text colors
    text: '#000000',
    textSecondary: '#3C3C43',
    textTertiary: '#8E8E93',
    textDisabled: '#C7C7CC',

    // Border colors
    border: '#C6C6C8',
    borderLight: '#E5E5EA',

    // Semantic colors
    success: '#34C759',
    successLight: '#30D158',
    warning: '#FF9500',
    warningLight: '#FF9F0A',
    error: '#FF3B30',
    errorLight: '#FF453A',
    info: '#5AC8FA',
    infoLight: '#64D2FF',

    // Shadow colors
    shadow: 'rgba(0, 0, 0, 0.1)',
    shadowStrong: 'rgba(0, 0, 0, 0.2)',

    // Overlay colors
    overlay: 'rgba(0, 0, 0, 0.4)',
    overlayLight: 'rgba(0, 0, 0, 0.2)',
  },

  dark: {
    // Primary palette
    primary: '#0A84FF',
    primaryDark: '#0070E0',
    primaryLight: '#409CFF',

    // Background colors
    background: '#000000',
    backgroundSecondary: '#1C1C1E',
    backgroundTertiary: '#2C2C2E',

    // Surface colors
    surface: '#1C1C1E',
    surfaceElevated: '#2C2C2E',

    // Text colors
    text: '#FFFFFF',
    textSecondary: '#EBEBF5',
    textTertiary: '#8E8E93',
    textDisabled: '#48484A',

    // Border colors
    border: '#38383A',
    borderLight: '#48484A',

    // Semantic colors
    success: '#30D158',
    successLight: '#32D74B',
    warning: '#FF9F0A',
    warningLight: '#FFB340',
    error: '#FF453A',
    errorLight: '#FF6961',
    info: '#64D2FF',
    infoLight: '#70D7FF',

    // Shadow colors
    shadow: 'rgba(0, 0, 0, 0.3)',
    shadowStrong: 'rgba(0, 0, 0, 0.5)',

    // Overlay colors
    overlay: 'rgba(0, 0, 0, 0.6)',
    overlayLight: 'rgba(0, 0, 0, 0.4)',
  },
} as const;

export type ColorScheme = 'light' | 'dark';
export type ThemeColors = typeof Colors.light;
