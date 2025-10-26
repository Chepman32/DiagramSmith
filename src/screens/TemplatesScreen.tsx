import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useTheme} from '@theme/ThemeContext';

export const TemplatesScreen: React.FC = () => {
  const {colors, spacing, typography} = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      padding: spacing.screenHorizontal,
      justifyContent: 'center',
      alignItems: 'center',
    },
    text: {
      ...typography.headlineMedium,
      color: colors.text,
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Templates Screen</Text>
    </View>
  );
};
