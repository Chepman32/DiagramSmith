import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useRoute} from '@react-navigation/native';
import {ExportScreenRouteProp} from '@navigation/types';
import {useTheme} from '@theme/ThemeContext';

export const ExportScreen: React.FC = () => {
  const route = useRoute<ExportScreenRouteProp>();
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
      <Text style={styles.text}>Export Screen (Diagram: {route.params.diagramId})</Text>
    </View>
  );
};
