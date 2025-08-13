# Shipton Partner App

A React Native CLI application for delivery partners built with modern React Native practices.

## Features

- Multi-language support (English, Hindi, Kannada)
- Document upload and verification
- Earnings tracking
- Real-time notifications
- Camera integration
- Dark/Light theme support

## Getting Started

### Prerequisites

- Node.js (>= 18)
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. For iOS, install pods:
   ```bash
   cd ios && pod install && cd ..
   ```

4. For Android, make sure you have Android SDK installed

### Running the App

#### Android
```bash
npm run android
```

#### iOS
```bash
npm run ios
```

### Development

The app uses:
- React Navigation for navigation
- React Native Reanimated for animations
- React Native Vector Icons for icons
- React Native Linear Gradient for gradients
- React Native Image Picker for image selection
- React Native Camera for camera functionality

### Project Structure

```
src/
├── components/          # Reusable components
├── contexts/           # React contexts (Theme, etc.)
├── hooks/              # Custom hooks
├── i18n/               # Internationalization
├── navigation/         # Navigation configuration
├── screens/            # Screen components
└── utils/              # Utility functions
```

### Building for Production

#### Android
```bash
npm run build:android
```

#### iOS
```bash
npm run build:ios
```