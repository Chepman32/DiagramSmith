import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useRoute} from '@react-navigation/native';
import {EditorScreenRouteProp} from '@navigation/types';
import {useTheme} from '@theme/ThemeContext';

export const EditorScreen: React.FC = () => {
  const route = useRoute<EditorScreenRouteProp>();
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
      <Text style={styles.text}>
        Editor Screen {route.params?.diagramId ? `(Diagram: ${route.params.diagramId})` : '(New)'}
      </Text>
    </View>
  );
};
