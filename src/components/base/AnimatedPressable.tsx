import React, {useCallback} from 'react';
import {Pressable, PressableProps, ViewStyle} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import {GestureDetector, Gesture} from 'react-native-gesture-handler';
import * as Haptics from 'react-native-haptic-feedback';

interface AnimatedPressableProps extends Omit<PressableProps, 'style'> {
  children: React.ReactNode;
  style?: ViewStyle;
  scaleOnPress?: boolean;
  hapticFeedback?: boolean;
  springConfig?: {
    stiffness?: number;
    damping?: number;
  };
}

/**
 * AnimatedPressable - Base component with spring-based press animation
 * Implements Motion 1-1 specification with scale and translateY effects
 */
export const AnimatedPressable: React.FC<AnimatedPressableProps> = ({
  children,
  style,
  scaleOnPress = true,
  hapticFeedback = true,
  springConfig = {stiffness: 240, damping: 18},
  onPress,
  ...props
}) => {
  const progress = useSharedValue(0);

  const tapGesture = Gesture.Tap()
    .onBegin(() => {
      if (hapticFeedback) {
        Haptics.trigger('impactLight');
      }
      progress.value = withSpring(1, {
        stiffness: springConfig.stiffness,
        damping: springConfig.damping,
      });
    })
    .onFinalize(() => {
      progress.value = withTiming(0, {duration: 260});
    });

  const animatedStyle = useAnimatedStyle(() => {
    if (!scaleOnPress) return {};

    return {
      transform: [
        {scale: 1 - 0.04 * progress.value}, // Scale down slightly on press
        {translateY: -4 * progress.value}, // Lift up on press
      ],
      opacity: 0.75 + 0.25 * (1 - progress.value),
    };
  });

  const handlePress = useCallback(
    (event: any) => {
      if (onPress) {
        onPress(event);
      }
    },
    [onPress],
  );

  return (
    <GestureDetector gesture={tapGesture}>
      <Animated.View style={[style, animatedStyle]}>
        <Pressable onPress={handlePress} {...props}>
          {children}
        </Pressable>
      </Animated.View>
    </GestureDetector>
  );
};
