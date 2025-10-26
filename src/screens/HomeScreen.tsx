import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {HomeScreenNavigationProp} from '@navigation/types';
import {useTheme} from '@theme/ThemeContext';

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const {colors, spacing, typography} = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      padding: spacing.screenHorizontal,
      justifyContent: 'center',
      alignItems: 'center',
    },
    title: {
      ...typography.displayMedium,
      color: colors.text,
      marginBottom: spacing.lg,
    },
    subtitle: {
      ...typography.bodyLarge,
      color: colors.textSecondary,
      marginBottom: spacing.xl,
      textAlign: 'center',
    },
    button: {
      backgroundColor: colors.primary,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderRadius: spacing.radiusMd,
      marginVertical: spacing.sm,
      minWidth: 200,
      alignItems: 'center',
    },
    buttonText: {
      ...typography.titleMedium,
      color: '#FFFFFF',
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>DiagramSmith</Text>
      <Text style={styles.subtitle}>Create beautiful diagrams offline</Text>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Editor', {})}>
        <Text style={styles.buttonText}>New Diagram</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Library')}>
        <Text style={styles.buttonText}>Library</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Templates')}>
        <Text style={styles.buttonText}>Templates</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Settings')}>
        <Text style={styles.buttonText}>Settings</Text>
      </TouchableOpacity>
    </View>
  );
};
