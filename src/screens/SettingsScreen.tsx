import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {useTheme} from '@theme/ThemeContext';

export const SettingsScreen: React.FC = () => {
  const {colors, spacing, typography, toggleTheme, colorScheme} = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      padding: spacing.screenHorizontal,
    },
    title: {
      ...typography.headlineMedium,
      color: colors.text,
      marginVertical: spacing.lg,
    },
    button: {
      backgroundColor: colors.primary,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderRadius: spacing.radiusMd,
      marginVertical: spacing.sm,
      alignItems: 'center',
    },
    buttonText: {
      ...typography.titleMedium,
      color: '#FFFFFF',
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      <TouchableOpacity style={styles.button} onPress={toggleTheme}>
        <Text style={styles.buttonText}>
          Toggle Theme (Current: {colorScheme === 'dark' ? 'Dark' : 'Light'})
        </Text>
      </TouchableOpacity>
    </View>
  );
};
