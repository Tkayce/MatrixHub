/**
 * ThemeToggle Component
 * Animated switch for dark/light theme toggle
 */

import { getThemeColors } from '@/constants/theme';
import { usePreferences } from '@/contexts/PreferencesContext';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import React from 'react';
import { Switch, Text, View } from 'react-native';
import { s } from 'react-native-wind';

export const ThemeToggle: React.FC = () => {
  const { effectiveTheme, toggleTheme, accentColor } = usePreferences();
  const isDark = effectiveTheme === 'dark';
  const colors = getThemeColors(isDark);
  const accentColorValue = colors.accent[accentColor];

  const handleToggle = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleTheme();
  };

  return (
    <View
      style={[
        s`flex-row items-center justify-between p-4 rounded-xl`,
        {
          backgroundColor: isDark ? colors.card : colors.card,
          borderWidth: 1,
          borderColor: isDark ? colors.border : colors.border,
        },
      ]}
    >
      <View style={s`flex-row items-center flex-1`}>
        <View
          style={[
            s`w-10 h-10 rounded-full items-center justify-center mr-3`,
            {
              backgroundColor: isDark ? colors.backgroundTertiary : colors.backgroundSecondary,
            },
          ]}
        >
          <Ionicons
            name={isDark ? 'moon' : 'sunny'}
            size={20}
            color={accentColorValue}
          />
        </View>
        
        <View style={s`flex-1`}>
          <Text
            style={[
              s`text-base font-semibold mb-1`,
              { color: isDark ? colors.text : colors.text },
            ]}
          >
            {isDark ? 'Dark Mode' : 'Light Mode'}
          </Text>
          <Text
            style={[
              s`text-xs`,
              { color: isDark ? colors.textSecondary : colors.textSecondary },
            ]}
          >
            {isDark ? 'Midnight-OLED theme' : 'Clean minimal theme'}
          </Text>
        </View>
      </View>
      
      <Switch
        value={isDark}
        onValueChange={handleToggle}
        trackColor={{
          false: colors.border,
          true: accentColorValue,
        }}
        thumbColor={isDark ? colors.text : colors.background}
        ios_backgroundColor={colors.border}
      />
    </View>
  );
};
