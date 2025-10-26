import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from './types';
import {HomeScreen} from '@screens/HomeScreen';
import {EditorScreen} from '@screens/EditorScreen';
import {LibraryScreen} from '@screens/LibraryScreen';
import {TemplatesScreen} from '@screens/TemplatesScreen';
import {ExportScreen} from '@screens/ExportScreen';
import {SettingsScreen} from '@screens/SettingsScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        gestureEnabled: true,
        fullScreenGestureEnabled: true,
      }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen
        name="Editor"
        component={EditorScreen}
        options={{
          animation: 'fade',
        }}
      />
      <Stack.Screen name="Library" component={LibraryScreen} />
      <Stack.Screen name="Templates" component={TemplatesScreen} />
      <Stack.Screen
        name="Export"
        component={ExportScreen}
        options={{
          presentation: 'modal',
        }}
      />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
};
