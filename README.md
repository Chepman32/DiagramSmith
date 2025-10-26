# DiagramSmith

> Offline-first diagram and flowchart creation app for iOS, built with React Native

## Overview

DiagramSmith is a production-ready React Native application for creating beautiful diagrams entirely offline. Built with modern React Native architecture (Fabric/TurboModules), it features gesture-first UX, physics-based animations, and comprehensive offline data persistence.

### Key Features

- **Offline-First**: All data stored locally using WatermelonDB (SQLite)
- **Modern Architecture**: React Native 0.75+ with New Architecture (Fabric/TurboModules)
- **Gesture-First UX**: Built with react-native-gesture-handler and Reanimated 3
- **Rich Animations**: Physics-based animations with spring dynamics
- **Skia Graphics**: Custom visual effects using @shopify/react-native-skia
- **Accessibility**: Full VoiceOver support, Dynamic Type, and focus management
- **Dark Mode**: Comprehensive theming system with light/dark variants
- **In-App Purchases**: Monetization via react-native-iap
- **Export**: PDF, Markdown, and JSON export capabilities

## Tech Stack

### Core
- **React Native** 0.75.4
- **TypeScript** 5.6+
- **React Navigation** 6.x (Native Stack)

### State & Data
- **Zustand** - State management with Immer middleware
- **WatermelonDB** - Offline-first database with SQLite
- **AsyncStorage** - Settings persistence

### UI & Animation
- **React Native Reanimated** 3.x - 60fps animations
- **React Native Gesture Handler** 2.x - Native gesture handling
- **React Native Skia** - 2D graphics rendering
- **React Native Safe Area Context** - Safe area handling

### Utilities
- **react-native-fs** - File system access
- **react-native-iap** - In-App Purchase integration
- **react-native-share** - Share functionality
- **date-fns** - Date formatting
- **uuid** - ID generation

### Development
- **Jest** - Unit testing
- **React Testing Library** - Component testing
- **Detox** - E2E testing
- **ESLint** - Code linting
- **Prettier** - Code formatting

## Project Structure

```
DiagramSmith/
├── src/
│   ├── components/       # Reusable UI components
│   │   └── ErrorBoundary.tsx
│   ├── screens/          # Screen components
│   │   ├── HomeScreen.tsx
│   │   ├── EditorScreen.tsx
│   │   ├── LibraryScreen.tsx
│   │   ├── TemplatesScreen.tsx
│   │   ├── ExportScreen.tsx
│   │   └── SettingsScreen.tsx
│   ├── navigation/       # Navigation configuration
│   │   ├── RootNavigator.tsx
│   │   └── types.ts
│   ├── store/           # Zustand state management
│   │   └── diagramStore.ts
│   ├── database/        # WatermelonDB models & schema
│   │   ├── schema.ts
│   │   ├── database.ts
│   │   ├── DatabaseProvider.tsx
│   │   └── models/
│   │       ├── Diagram.ts
│   │       ├── DiagramNode.ts
│   │       └── DiagramConnection.ts
│   ├── theme/           # Theming system
│   │   ├── colors.ts
│   │   ├── typography.ts
│   │   ├── spacing.ts
│   │   ├── ThemeContext.tsx
│   │   └── ThemeProvider.tsx
│   ├── utils/           # Utility functions
│   ├── hooks/           # Custom React hooks
│   ├── types/           # TypeScript type definitions
│   ├── constants/       # App constants
│   └── assets/          # Static assets
├── ios/                 # iOS native code
├── android/             # Android native code
├── App.tsx             # Root component
├── index.js            # Entry point
└── package.json        # Dependencies

```

## Getting Started

### Prerequisites

- **Node.js** >= 18
- **Yarn** 1.22+ or npm
- **iOS Development**:
  - macOS with Xcode 15+
  - CocoaPods (`sudo gem install cocoapods`)
- **Android Development**:
  - Android Studio with SDK 34
  - JDK 17+

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd DiagramSmith
   ```

2. **Install dependencies**
   ```bash
   yarn install
   # or
   npm install
   ```

3. **iOS Setup**
   ```bash
   cd ios
   pod install
   cd ..
   ```

4. **Android Setup**
   - Open `android/` folder in Android Studio
   - Sync Gradle files
   - Ensure SDK 34 is installed

### Running the App

#### iOS
```bash
yarn ios
# or
npx react-native run-ios
```

#### Android
```bash
yarn android
# or
npx react-native run-android
```

#### Metro Bundler
```bash
yarn start
# or
npx react-native start
```

## Development

### Type Checking
```bash
yarn typecheck
```

### Linting
```bash
yarn lint
```

### Testing
```bash
# Unit & Integration tests
yarn test

# With coverage
yarn test --coverage

# E2E tests (Detox)
# iOS
yarn detox build --configuration ios.sim.debug
yarn detox test --configuration ios.sim.debug

# Android
yarn detox build --configuration android.emu.debug
yarn detox test --configuration android.emu.debug
```

### Clean Build
```bash
yarn clean
```

## Architecture

### New Architecture (Fabric)

This app is built with React Native's New Architecture enabled:
- **Fabric** - New rendering system
- **TurboModules** - New native modules system
- **JSI** - JavaScript Interface for direct native calls

Configuration in `babel.config.js`, `ios/Podfile`, and `android/app/build.gradle`.

### State Management

**Zustand** with Immer middleware for immutable state updates:
- `diagramStore.ts` - Canvas state, nodes, connections, undo/redo

### Data Persistence

**WatermelonDB** provides:
- Offline-first architecture
- Lazy loading
- Reactive data layer
- Migrations support

### Navigation

**React Navigation** with Native Stack:
- Gesture-enabled navigation
- Custom transitions
- Type-safe routing

### Theming

Dynamic theming with:
- Light/Dark mode support
- SF Pro typography (iOS)
- 8pt spacing grid
- Semantic color tokens

## Building for Production

### iOS

1. **Configure signing in Xcode**
   - Open `ios/DiagramSmith.xcworkspace`
   - Select project → Signing & Capabilities
   - Set Team and Bundle Identifier

2. **Archive**
   ```bash
   cd ios
   xcodebuild -workspace DiagramSmith.xcworkspace \
              -scheme DiagramSmith \
              -configuration Release \
              -archivePath ./build/DiagramSmith.xcarchive \
              archive
   ```

3. **Export IPA**
   - Open Xcode → Window → Organizer
   - Select archive → Distribute App

### Android

1. **Generate signing key**
   ```bash
   keytool -genkeypair -v -storetype PKCS12 \
           -keystore release.keystore \
           -alias release-key \
           -keyalg RSA -keysize 2048 \
           -validity 10000
   ```

2. **Configure signing** in `android/app/build.gradle`

3. **Build APK/AAB**
   ```bash
   cd android
   ./gradlew assembleRelease  # APK
   ./gradlew bundleRelease    # AAB for Play Store
   ```

## Performance Optimization

- **Hermes** engine enabled for faster startup
- **ProGuard** enabled in release builds
- **Bundle size** optimization with inline requires
- **60fps** animations with Reanimated worklets
- **Lazy loading** for screens and components

## Accessibility

- VoiceOver/TalkBack support on all interactive elements
- Dynamic Type scaling
- Minimum 44pt touch targets
- Semantic color contrast ratios (WCAG AA)
- Focus order optimization

## License

Copyright © 2025 DiagramSmith. All rights reserved.

## Support

For issues and feature requests, please use the GitHub issue tracker.

---

**Built with ❤️ using React Native**
