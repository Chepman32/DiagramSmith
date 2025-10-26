import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import {Canvas, RoundedRect, LinearGradient, vec, Shadow} from '@shopify/react-native-skia';
import {useTheme} from '@theme/ThemeContext';

interface Component_1_1_Props {
  prop1: number; // angle
  prop2: number; // length
  prop3: number; // opacity
  prop4: string; // string
  prop5: 'option1' | 'option2' | 'option3'; // enum
  prop6: string; // string
  prop7: string; // icon (will be rendered as text for now)
  prop8: number; // length
  onPress?: () => void;
}

/**
 * Component 1.1
 * Purpose: Reusable building block with gesture handling and animations
 * Gestures: longPress, fling, pinch, edgeSwipe
 * Animation hooks: onFocusTransition, onPressScaleSpring, onDismissSwipe, onRevealFling
 * Skia: vector icon, elevation shadows, gradient fills, path morph
 */
export const Component_1_1: React.FC<Component_1_1_Props> = ({
  prop1,
  prop2,
  prop3,
  prop4,
  prop5,
  prop6,
  prop7,
  prop8,
  onPress,
}) => {
  const {colors, spacing} = useTheme();

  // Shared values for animations
  const focusProgress = useSharedValue(0);
  const pressScale = useSharedValue(0);
  const swipeX = useSharedValue(0);
  const flingProgress = useSharedValue(0);

  // Long press gesture
  const longPressGesture = Gesture.LongPress()
    .minDuration(500)
    .onStart(() => {
      focusProgress.value = withSpring(1, {stiffness: 240, damping: 18});
    })
    .onEnd(() => {
      focusProgress.value = withTiming(0, {duration: 260, easing: Easing.out(Easing.cubic)});
      if (onPress) onPress();
    });

  // Pinch gesture
  const pinchGesture = Gesture.Pinch().onUpdate(event => {
    pressScale.value = event.scale - 1;
  });

  // Pan gesture for swipe
  const panGesture = Gesture.Pan().onUpdate(event => {
    swipeX.value = event.translationX;
  });

  // Combine gestures
  const composedGestures = Gesture.Simultaneous(
    longPressGesture,
    pinchGesture,
    panGesture,
  );

  // Animated styles
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {scale: 1 + 0.06 * focusProgress.value + pressScale.value * 0.1},
      {translateY: -8 * focusProgress.value},
      {translateX: swipeX.value * 0.5},
      {rotate: `${prop1 * focusProgress.value}deg`},
    ],
    opacity: prop3 * (0.75 + 0.25 * focusProgress.value),
  }));

  const styles = StyleSheet.create({
    container: {
      width: prop2,
      height: prop8,
      borderRadius: spacing.radiusMd,
      overflow: 'hidden',
    },
    content: {
      flex: 1,
      padding: spacing.md,
      justifyContent: 'center',
      alignItems: 'center',
    },
    text: {
      color: colors.text,
      fontSize: 16,
    },
    icon: {
      fontSize: 24,
      marginBottom: spacing.sm,
    },
  });

  return (
    <GestureDetector gesture={composedGestures}>
      <Animated.View style={[styles.container, animatedStyle]}>
        {/* Skia Canvas for gradient and shadow */}
        <Canvas style={StyleSheet.absoluteFill}>
          <RoundedRect
            x={0}
            y={0}
            width={prop2}
            height={prop8}
            r={spacing.radiusMd}
            color={colors.surface}>
            <LinearGradient
              start={vec(0, 0)}
              end={vec(prop2, prop8)}
              colors={[colors.primary, colors.primaryLight]}
            />
            <Shadow dx={0} dy={2} blur={8} color={colors.shadow} />
          </RoundedRect>
        </Canvas>

        <View style={styles.content}>
          <Text style={styles.icon}>{prop7}</Text>
          <Text style={styles.text}>{prop4}</Text>
          <Text style={styles.text}>{prop6}</Text>
          <Text style={styles.text}>Mode: {prop5}</Text>
        </View>
      </Animated.View>
    </GestureDetector>
  );
};
