import React from 'react';
import {Text, StyleSheet, ViewStyle, TextStyle} from 'react-native';
import {AnimatedPressable} from './AnimatedPressable';
import {useTheme} from '@theme/ThemeContext';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'small' | 'medium' | 'large';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  fullWidth = false,
  icon,
  style,
}) => {
  const {colors, spacing, typography} = useTheme();

  const getBackgroundColor = () => {
    if (disabled) return colors.textDisabled;
    switch (variant) {
      case 'primary':
        return colors.primary;
      case 'secondary':
        return colors.backgroundSecondary;
      case 'outline':
        return 'transparent';
      case 'ghost':
        return 'transparent';
      default:
        return colors.primary;
    }
  };

  const getTextColor = () => {
    if (disabled) return colors.textSecondary;
    switch (variant) {
      case 'primary':
        return '#FFFFFF';
      case 'secondary':
        return colors.text;
      case 'outline':
        return colors.primary;
      case 'ghost':
        return colors.primary;
      default:
        return '#FFFFFF';
    }
  };

  const getPadding = () => {
    switch (size) {
      case 'small':
        return {
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.sm,
        };
      case 'medium':
        return {
          paddingHorizontal: spacing.lg,
          paddingVertical: spacing.md,
        };
      case 'large':
        return {
          paddingHorizontal: spacing.xl,
          paddingVertical: spacing.md + spacing.xs,
        };
      default:
        return {
          paddingHorizontal: spacing.lg,
          paddingVertical: spacing.md,
        };
    }
  };

  const getTypography = (): TextStyle => {
    switch (size) {
      case 'small':
        return typography.labelMedium;
      case 'medium':
        return typography.titleMedium;
      case 'large':
        return typography.titleLarge;
      default:
        return typography.titleMedium;
    }
  };

  const buttonStyles = StyleSheet.create({
    button: {
      backgroundColor: getBackgroundColor(),
      borderRadius: spacing.radiusMd,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      minHeight: spacing.minTouchTarget,
      borderWidth: variant === 'outline' ? 1 : 0,
      borderColor: variant === 'outline' ? colors.primary : 'transparent',
      ...(fullWidth && {width: '100%'}),
      ...getPadding(),
    },
    text: {
      ...getTypography(),
      color: getTextColor(),
      fontWeight: '600',
    },
    icon: {
      marginRight: spacing.sm,
    },
  });

  return (
    <AnimatedPressable
      style={[buttonStyles.button, style]}
      onPress={onPress}
      disabled={disabled}
      scaleOnPress={!disabled}>
      {icon && <Text style={buttonStyles.icon}>{icon}</Text>}
      <Text style={buttonStyles.text}>{title}</Text>
    </AnimatedPressable>
  );
};
