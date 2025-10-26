import {NavigationProp, RouteProp} from '@react-navigation/native';

export type RootStackParamList = {
  Home: undefined;
  Editor: {diagramId?: string};
  Library: undefined;
  Templates: undefined;
  Export: {diagramId: string};
  Settings: undefined;
};

export type RootNavigationProp = NavigationProp<RootStackParamList>;

export type HomeScreenNavigationProp = NavigationProp<RootStackParamList, 'Home'>;
export type EditorScreenNavigationProp = NavigationProp<RootStackParamList, 'Editor'>;
export type LibraryScreenNavigationProp = NavigationProp<RootStackParamList, 'Library'>;
export type TemplatesScreenNavigationProp = NavigationProp<RootStackParamList, 'Templates'>;
export type ExportScreenNavigationProp = NavigationProp<RootStackParamList, 'Export'>;
export type SettingsScreenNavigationProp = NavigationProp<RootStackParamList, 'Settings'>;

export type HomeScreenRouteProp = RouteProp<RootStackParamList, 'Home'>;
export type EditorScreenRouteProp = RouteProp<RootStackParamList, 'Editor'>;
export type LibraryScreenRouteProp = RouteProp<RootStackParamList, 'Library'>;
export type TemplatesScreenRouteProp = RouteProp<RootStackParamList, 'Templates'>;
export type ExportScreenRouteProp = RouteProp<RootStackParamList, 'Export'>;
export type SettingsScreenRouteProp = RouteProp<RootStackParamList, 'Settings'>;
