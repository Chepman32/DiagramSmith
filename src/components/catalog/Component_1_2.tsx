import React from 'react';
import {StyleSheet, View} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import {Canvas, RoundedRect, Path, Skia} from '@shopify/react-native-skia';
import {useTheme} from '@theme/ThemeContext';

interface Component_1_2_Props {
  prop1: number; // number
  prop2: number; // opacity
  prop3: number; // angle
  prop4: boolean; // boolean
  prop5: number; // number
  prop6: string; // color
  prop7: number; // length
  prop8: number; // opacity
}

/**
 * Component 1.2
 * Gestures: tap, doubleTap, drag, longPress
 */
export const Component_1_2: React.FC<Component_1_2_Props> = ({
  prop1,
  prop2,
  prop3,
  prop4,
  prop5,
  prop6,
  prop7,
  prop8,
}) => {
  const {colors, spacing} = useTheme();

  const t = useSharedValue(0);
  const dragX = useSharedValue(0);
  const dragY = useSharedValue(0);

  // Tap gesture
  const tapGesture = Gesture.Tap().onStart(() => {
    t.value = withSpring(1, {stiffness: 240, damping: 18});
  });

  // Double tap
  const doubleTapGesture = Gesture.Tap()
    .numberOfTaps(2)
    .onStart(() => {
      t.value = withTiming(0, {duration: 260, easing: Easing.out(Easing.cubic)});
    });

  // Drag gesture
  const dragGesture = Gesture.Pan().onChange(event => {
    dragX.value = event.translationX;
    dragY.value = event.translationY;
  });

  // Long press
  const longPressGesture = Gesture.LongPress().onStart(() => {
    t.value = withSpring(0.5, {stiffness: 180, damping: 14});
  });

  const composedGestures = Gesture.Race(
    doubleTapGesture,
    tapGesture,
    dragGesture,
    longPressGesture,
  );

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {scale: 1 + 0.06 * t.value},
      {translateY: -8 * t.value + dragY.value},
      {translateX: dragX.value},
      {rotate: `${prop3 * t.value}deg`},
    ],
    opacity: prop2 * (0.75 + 0.25 * t.value),
  }));

  // Create path for custom shape morphing
  const path = Skia.Path.Make();
  path.moveTo(0, prop7 / 2);
  path.lineTo(prop7 / 2, 0);
  path.lineTo(prop7, prop7 / 2);
  path.lineTo(prop7 / 2, prop7);
  path.close();

  const styles = StyleSheet.create({
    container: {
      width: prop7,
      height: prop7,
      borderRadius: spacing.radiusSm,
    },
  });

  return (
    <GestureDetector gesture={composedGestures}>
      <Animated.View style={[styles.container, animatedStyle]}>
        <Canvas style={StyleSheet.absoluteFill}>
          <RoundedRect
            x={0}
            y={0}
            width={prop7}
            height={prop7}
            r={spacing.radiusSm}
            color={prop4 ? prop6 : colors.backgroundSecondary}
            opacity={prop8}
          />
          {prop4 && <Path path={path} color={colors.primary} opacity={prop8} />}
        </Canvas>
      </Animated.View>
    </GestureDetector>
  );
};
