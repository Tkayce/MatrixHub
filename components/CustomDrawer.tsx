/**
 * CustomDrawer Component
 * Custom drawer content with categories and navigation
 */

import { getThemeColors } from '@/constants/theme';
import { UNITS, type CategoryType } from '@/constants/units';
import { usePreferences } from '@/contexts/PreferencesContext';
import { Ionicons } from '@expo/vector-icons';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { usePathname, useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { s } from 'react-native-wind';

interface DrawerItemProps {
  icon: string;
  label: string;
  onPress: () => void;
  isActive?: boolean;
  accentColor: string;
  isDark: boolean;
}

const DrawerItem: React.FC<DrawerItemProps> = ({
  icon,
  label,
  onPress,
  isActive = false,
  accentColor,
  isDark,
}) => {
  const colors = getThemeColors(isDark);
  
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        s`flex-row items-center px-4 py-3 rounded-lg mx-2 my-1`,
        {
          backgroundColor: isActive
            ? (isDark ? colors.cardHover : colors.backgroundTertiary)
            : pressed
            ? (isDark ? colors.card : colors.backgroundSecondary)
            : 'transparent',
        },
      ]}
    >
      <Ionicons
        name={icon as any}
        size={22}
        color={isActive ? accentColor : colors.textSecondary}
        style={s`mr-3`}
      />
      <Text
        style={[
          s`text-base font-medium flex-1`,
          {
            color: isActive ? accentColor : (isDark ? colors.text : colors.text),
          },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
};

export const CustomDrawer: React.FC<any> = (props) => {
  const { effectiveTheme, accentColor } = usePreferences();
  const isDark = effectiveTheme === 'dark';
  const colors = getThemeColors(isDark);
  const accentColorValue = colors.accent[accentColor];
  const router = useRouter();
  const pathname = usePathname();

  const navigateTo = (path: string) => {
    router.push(path as any);
  };

  const categories: CategoryType[] = [
    'length',
    'mass',
    'temperature',
    'area',
    'volume',
    'time',
    'speed',
    'pressure',
    'energy',
    'power',
    'force',
    'digital',
    'cooking',
    'angle',
    'frequency',
  ];

  return (
    <DrawerContentScrollView
      {...props}
      style={{
        backgroundColor: isDark ? colors.background : colors.background,
      }}
      contentContainerStyle={s`flex-1`}
    >
      {/* Header */}
      <View style={s`px-4 py-6 border-b`} pointerEvents="none">
        <View style={s`flex-row items-center mb-2`}>
          <View
            style={[
              s`w-10 h-10 rounded-xl items-center justify-center mr-3`,
              { backgroundColor: accentColorValue },
            ]}
          >
            <Ionicons name="grid" size={24} color={isDark ? colors.background : colors.text} />
          </View>
          <View>
            <Text
              style={[
                s`text-2xl font-bold`,
                { color: isDark ? colors.text : colors.text },
              ]}
            >
              MatrixHub
            </Text>
          </View>
        </View>
        <Text
          style={[
            s`text-xs ml-13`,
            { color: colors.textSecondary },
          ]}
        >
          Omni-Conversion Engine
        </Text>
      </View>

      {/* Dashboard */}
      <View style={s`py-2`}>
        <DrawerItem
          icon="home"
          label="Dashboard"
          onPress={() => navigateTo('/')}
          isActive={pathname === '/'}
          accentColor={accentColorValue}
          isDark={isDark}
        />
      </View>

      {/* Categories Section */}
      <View style={s`py-2`}>
        <Text
          style={[
            s`text-xs font-semibold px-4 py-2 uppercase`,
            { color: colors.textTertiary },
          ]}
        >
          Categories
        </Text>
        <ScrollView style={{ maxHeight: 340 }} showsVerticalScrollIndicator={false}>
        {categories.map((categoryId) => {
          const category = UNITS[categoryId];
          const isActive = pathname.includes(`/convert/${categoryId}`);
          
          return (
            <DrawerItem
              key={categoryId}
              icon={category.icon}
              label={category.name}
              onPress={() => navigateTo(`/convert/${categoryId}`)}
              isActive={isActive}
              accentColor={accentColorValue}
              isDark={isDark}
            />
          );
        })}
        </ScrollView>
      </View>

      {/* Utility Section */}
      <View style={s`py-2 mt-auto border-t`}>
        <DrawerItem
          icon="search"
          label="Search Units"
          onPress={() => navigateTo('/search')}
          isActive={pathname === '/search'}
          accentColor={accentColorValue}
          isDark={isDark}
        />
        <DrawerItem
          icon="settings"
          label="Settings"
          onPress={() => navigateTo('/settings')}
          isActive={pathname === '/settings'}
          accentColor={accentColorValue}
          isDark={isDark}
        />
      </View>
    </DrawerContentScrollView>
  );
};
