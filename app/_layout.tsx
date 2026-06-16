/**
 * MatrixHub Root Layout
 * Sets up drawer navigation with theme provider
 */

import { CustomDrawer } from '@/components/CustomDrawer';
import { getThemeColors } from '@/constants/theme';
import { PreferencesProvider, usePreferences } from '@/contexts/PreferencesContext';
import { Drawer } from 'expo-router/drawer';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

function DrawerLayout() {
  const { effectiveTheme, accentColor } = usePreferences();
  const isDark = effectiveTheme === 'dark';
  const colors = getThemeColors(isDark);
  const accentColorValue = colors.accent[accentColor];

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      
      <Drawer
        drawerContent={(props) => <CustomDrawer {...props} />}
        screenOptions={{
          headerStyle: {
            backgroundColor: isDark ? colors.background : colors.background,
          },
          headerTintColor: accentColorValue,
          headerTitleStyle: {
            fontWeight: '600',
          },
          drawerStyle: {
            backgroundColor: isDark ? colors.background : colors.background,
            width: 280,
          },
          drawerType: 'slide',
          overlayColor: 'rgba(0, 0, 0, 0.5)',
        }}
      >
        <Drawer.Screen
          name="index"
          options={{
            headerTitle: 'MatrixHub',
            drawerLabel: 'Dashboard',
          }}
        />
        
        <Drawer.Screen
          name="convert/[category]"
          options={{
            headerTitle: 'Convert',
            drawerItemStyle: { display: 'none' },
          }}
        />
        
        <Drawer.Screen
          name="search"
          options={{
            headerTitle: 'Search Units',
            drawerLabel: 'Search',
          }}
        />
        
        <Drawer.Screen
          name="settings"
          options={{
            headerTitle: 'Settings',
            drawerLabel: 'Settings',
          }}
        />
      </Drawer>
    </>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PreferencesProvider>
        <DrawerLayout />
      </PreferencesProvider>
    </GestureHandlerRootView>
  );
}
