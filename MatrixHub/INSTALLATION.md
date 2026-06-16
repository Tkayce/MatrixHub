# MatrixHub Installation Guide

## Required Dependencies

Before running the app, install all required dependencies:

### 1. Install Base Dependencies
```bash
npm install
```

### 2. Install Conversion Engine
```bash
npm install mathjs
```

### 3. Install Styling Library
```bash
npm install react-native-wind
```

### 4. Install Storage
```bash
npx expo install @react-native-async-storage/async-storage
```

### 5. Install Clipboard
```bash
npx expo install expo-clipboard
```

### 6. Install Drawer Navigation
```bash
npm install @react-navigation/drawer
```

### Complete Installation Command (All at Once)
```bash
npm install mathjs react-native-wind @react-navigation/drawer && npx expo install @react-native-async-storage/async-storage expo-clipboard
```

## Running the App

After installing dependencies:

```bash
npm start
```

Then:
- Press `i` to open iOS simulator
- Press `a` to open Android emulator
- Scan QR code with Expo Go app on your physical device

## Troubleshooting

### Module Not Found Errors
If you see "Cannot find module" errors:
1. Delete `node_modules` folder: `rm -rf node_modules`
2. Delete package-lock.json: `rm package-lock.json`
3. Reinstall: `npm install`
4. Run the complete installation command above

### Type Declaration Errors
Install type definitions:
```bash
npm install --save-dev @types/mathjs
```

### Gesture Handler Issues
If drawer navigation doesn't work:
```bash
npx expo install react-native-gesture-handler
```

### AsyncStorage Errors
Make sure to use Expo's version:
```bash
npx expo install @react-native-async-storage/async-storage
```

## Project Structure

```
MatrixHub/
├── app/                          # Screens
│   ├── _layout.tsx              # Root layout with drawer
│   ├── index.tsx                # Dashboard
│   ├── convert/[category].tsx   # Conversion screen
│   ├── search.tsx               # Search units
│   └── settings.tsx             # Settings
├── components/                   # UI Components
│   ├── BentoCard.tsx
│   ├── CommandBar.tsx
│   ├── CustomDrawer.tsx
│   ├── ResultCard.tsx
│   ├── ThemeToggle.tsx
│   └── UnitPicker.tsx
├── constants/                    # Configuration
│   ├── theme.ts                 # Dark/Light themes
│   └── units.ts                 # 200+ units
├── contexts/
│   └── PreferencesContext.tsx   # Theme & settings state
├── hooks/
│   └── useConverter.ts          # Conversion engine
└── utils/
    ├── nlParser.ts              # Natural language parser
    └── specialtyConverters.ts  # Custom converters
```

## Features Implemented

✅ Drawer navigation with all categories
✅ Dark and Light theme support
✅ Theme toggle in Settings
✅ 200+ units across 15 categories
✅ Live matrix conversion
✅ Natural language Command Bar
✅ Copy to clipboard with haptics
✅ Scientific notation toggle
✅ Decimal precision control
✅ Accent color customization
✅ AsyncStorage persistence

## Next Steps

1. Install dependencies using commands above
2. Run `npm start`
3. Open in simulator/device
4. Test dashboard and drawer navigation
5. Try natural language queries: "50 kg to lbs"
6. Toggle theme in Settings
7. Explore all 15 categories

## Dependencies Added to Project

- `mathjs` - Conversion engine (200+ units)
- `react-native-wind` - Styling with `s` syntax
- `@react-navigation/drawer` - Drawer navigation
- `@react-native-async-storage/async-storage` - Preferences persistence
- `expo-clipboard` - Copy functionality

All other dependencies (expo-router, react-native-gesture-handler, etc.) were already included in the base Expo template.
