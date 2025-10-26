/**
 * Spacing System for DiagramSmith
 * Based on SDD Section 5: Visual System
 * 8pt spacing grid with safe-area awareness
 */

export const Spacing = {
  // Base unit: 8pt
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
  xxxl: 48,

  // Micro spacing
  micro: 2,

  // Section spacing
  section: 24,
  sectionLarge: 40,

  // Screen padding
  screenHorizontal: 16,
  screenVertical: 16,

  // Hit targets (minimum 44pt for iOS)
  minTouchTarget: 44,

  // Border radius
  radiusXs: 4,
  radiusSm: 8,
  radiusMd: 12,
  radiusLg: 16,
  radiusXl: 20,
  radiusFull: 9999,

  // Elevation (for shadows)
  elevation: {
    none: 0,
    sm: 1,
    md: 2,
    lg: 4,
    xl: 8,
  },
} as const;

export type SpacingKey = keyof typeof Spacing;
