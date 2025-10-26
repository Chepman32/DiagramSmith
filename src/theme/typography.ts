/**
 * Typography System for DiagramSmith
 * Based on SDD Section 5: Visual System
 * SF Pro Text/Display with dynamic type scaling
 */

import {Platform, TextStyle} from 'react-native';

const fontFamily = Platform.select({
  ios: 'SF Pro',
  android: 'sans-serif',
  default: 'System',
});

export const Typography = {
  // Display styles (large headers)
  displayLarge: {
    fontFamily: `${fontFamily} Display`,
    fontSize: 57,
    lineHeight: 64,
    fontWeight: '700' as TextStyle['fontWeight'],
    letterSpacing: -0.25,
  },
  displayMedium: {
    fontFamily: `${fontFamily} Display`,
    fontSize: 45,
    lineHeight: 52,
    fontWeight: '700' as TextStyle['fontWeight'],
    letterSpacing: 0,
  },
  displaySmall: {
    fontFamily: `${fontFamily} Display`,
    fontSize: 36,
    lineHeight: 44,
    fontWeight: '600' as TextStyle['fontWeight'],
    letterSpacing: 0,
  },

  // Headline styles
  headlineLarge: {
    fontFamily: fontFamily,
    fontSize: 32,
    lineHeight: 40,
    fontWeight: '600' as TextStyle['fontWeight'],
    letterSpacing: 0,
  },
  headlineMedium: {
    fontFamily: fontFamily,
    fontSize: 28,
    lineHeight: 36,
    fontWeight: '600' as TextStyle['fontWeight'],
    letterSpacing: 0,
  },
  headlineSmall: {
    fontFamily: fontFamily,
    fontSize: 24,
    lineHeight: 32,
    fontWeight: '600' as TextStyle['fontWeight'],
    letterSpacing: 0,
  },

  // Title styles
  titleLarge: {
    fontFamily: fontFamily,
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '600' as TextStyle['fontWeight'],
    letterSpacing: 0,
  },
  titleMedium: {
    fontFamily: fontFamily,
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '600' as TextStyle['fontWeight'],
    letterSpacing: 0.15,
  },
  titleSmall: {
    fontFamily: fontFamily,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600' as TextStyle['fontWeight'],
    letterSpacing: 0.1,
  },

  // Body styles
  bodyLarge: {
    fontFamily: fontFamily,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '400' as TextStyle['fontWeight'],
    letterSpacing: 0.5,
  },
  bodyMedium: {
    fontFamily: fontFamily,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '400' as TextStyle['fontWeight'],
    letterSpacing: 0.25,
  },
  bodySmall: {
    fontFamily: fontFamily,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '400' as TextStyle['fontWeight'],
    letterSpacing: 0.4,
  },

  // Label styles
  labelLarge: {
    fontFamily: fontFamily,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500' as TextStyle['fontWeight'],
    letterSpacing: 0.1,
  },
  labelMedium: {
    fontFamily: fontFamily,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '500' as TextStyle['fontWeight'],
    letterSpacing: 0.5,
  },
  labelSmall: {
    fontFamily: fontFamily,
    fontSize: 11,
    lineHeight: 16,
    fontWeight: '500' as TextStyle['fontWeight'],
    letterSpacing: 0.5,
  },

  // Caption styles
  caption: {
    fontFamily: fontFamily,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '400' as TextStyle['fontWeight'],
    letterSpacing: 0.4,
  },

  // Monospace (for code/technical content)
  mono: {
    fontFamily: Platform.select({
      ios: 'SF Mono',
      android: 'monospace',
      default: 'monospace',
    }),
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '400' as TextStyle['fontWeight'],
    letterSpacing: 0,
  },
} as const;

export type TypographyVariant = keyof typeof Typography;

/**
 * Dynamic type scale multipliers based on iOS accessibility settings
 */
export const DynamicTypeScale = {
  xSmall: 0.82,
  small: 0.88,
  medium: 1.0,
  large: 1.12,
  xLarge: 1.23,
  xxLarge: 1.35,
  xxxLarge: 1.53,
} as const;
