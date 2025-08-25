# My247Reads

A React Native TypeScript project with Tailwind CSS support using NativeWind.

## Features

- ⚛️ React Native with TypeScript
- 🎨 Tailwind CSS styling with NativeWind
- 📱 Expo framework for easy development
- 🔧 Pre-configured build tools

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (optional but recommended)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on your preferred platform:
```bash
# iOS Simulator
npm run ios

# Android Emulator
npm run android

# Web Browser
npm run web
```

## Project Structure

```
My247Reads/
├── App.tsx              # Main application component
├── app.json             # Expo configuration
├── babel.config.js      # Babel configuration with NativeWind
├── tailwind.config.js   # Tailwind CSS configuration
├── tsconfig.json        # TypeScript configuration
├── package.json         # Dependencies and scripts
└── assets/              # Static assets
```

## Using Tailwind CSS

This project uses NativeWind to bring Tailwind CSS to React Native. You can use Tailwind classes directly in your components:

```tsx
import { View, Text } from 'react-native';

export default function MyComponent() {
  return (
    <View className="flex-1 bg-blue-50 p-4">
      <Text className="text-xl font-bold text-gray-800">
        Hello Tailwind CSS!
      </Text>
    </View>
  );
}
```

## Available Scripts

- `npm start` - Start the Expo development server
- `npm run ios` - Run on iOS simulator
- `npm run android` - Run on Android emulator
- `npm run web` - Run in web browser
- `npm run build` - Build the app for production

## Dependencies

- **React Native** - Mobile app framework
- **Expo** - Development platform
- **TypeScript** - Type-safe JavaScript
- **NativeWind** - Tailwind CSS for React Native
- **Tailwind CSS** - Utility-first CSS framework

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).
# my247readsLibrary

# my247readsLibrary
# my247readsLibrary
