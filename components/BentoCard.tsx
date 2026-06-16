/**
 * BentoCard Component
 * Tappable card for category navigation in the dashboard
 */

import { getThemeColors } from '@/constants/theme';
import type { CategoryType } from '@/constants/units';
import { UNITS } from '@/constants/units';
import { usePreferences } from '@/contexts/PreferencesContext';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { s } from 'react-native-wind';

interface BentoCardProps {
  category: CategoryType;
  onPress: () => void;
}

export const BentoCard: React.FC<BentoCardProps> = ({ category, onPress }) => {
  const { effectiveTheme, accentColor } = usePreferences();
  const isDark = effectiveTheme === 'dark';
  const colors = getThemeColors(isDark);
  
  const categoryInfo = UNITS[category];
  const accentColorValue = colors.accent[categoryInfo.color as keyof typeof colors.accent] || colors.accent.cyan;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        s`rounded-xl p-4 m-2 items-center justify-center`,
        {
          width: 180,
          backgroundColor: isDark ? colors.card : colors.card,
          borderWidth: 1,
          borderColor: isDark ? colors.border : colors.border,
          opacity: pressed ? 0.7 : 1,
          minHeight: 120,
        },
      ]}
    >
      <View style={s`items-center mb-2`}>
        <Ionicons
          name={categoryInfo.icon as any}
          size={32}
          color={accentColorValue}
        />
      </View>
      <Text
        style={[
          s`text-lg font-semibold mb-1 text-center`,
          { color: isDark ? colors.text : colors.text, flexWrap: 'wrap' },
        ]}
        numberOfLines={2}
        ellipsizeMode="tail"
      >
        {categoryInfo.name}
      </Text>
      <Text
        style={[
          s`text-xs text-center`,
          { color: isDark ? colors.textSecondary : colors.textSecondary },
        ]}
        numberOfLines={2}
      >
        {categoryInfo.description}
      </Text>
    </Pressable>
  );
};
