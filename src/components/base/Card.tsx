import React from 'react';
import {View, ViewStyle, StyleSheet} from 'react-native';
import {Canvas, RoundedRect, Shadow, Paint} from '@shopify/react-native-skia';
import {useTheme} from '@theme/ThemeContext';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  elevation?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  onPress?: () => void;
}

/**
 * Card component with Skia-based elevation shadows
 * Implements custom shadow rendering as per SDD Component specifications
 */
export const Card: React.FC<CardProps> = ({children, style, elevation = 'md', onPress}) => {
  const {colors, spacing} = useTheme();

  const getShadowProps = () => {
    switch (elevation) {
      case 'none':
        return {blur: 0, dx: 0, dy: 0};
      case 'sm':
        return {blur: 4, dx: 0, dy: 1};
      case 'md':
        return {blur: 8, dx: 0, dy: 2};
      case 'lg':
        return {blur: 16, dx: 0, dy: 4};
      case 'xl':
        return {blur: 24, dx: 0, dy: 8};
      default:
        return {blur: 8, dx: 0, dy: 2};
    }
  };

  const shadowProps = getShadowProps();

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.surface,
      borderRadius: spacing.radiusMd,
      overflow: 'hidden',
    },
    content: {
      padding: spacing.md,
    },
  });

  return (
    <View style={[styles.container, style]}>
      {elevation !== 'none' && (
        <Canvas
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: -1,
          }}>
          <RoundedRect
            x={0}
            y={0}
            width="100%"
            height="100%"
            r={spacing.radiusMd}
            color={colors.surface}>
            <Shadow
              dx={shadowProps.dx}
              dy={shadowProps.dy}
              blur={shadowProps.blur}
              color={colors.shadow}
            />
          </RoundedRect>
        </Canvas>
      )}
      <View style={styles.content}>{children}</View>
    </View>
  );
};
