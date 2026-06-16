/**
 * ResultCard Component
 * Displays a single conversion result with copy functionality
 */

import { getThemeColors } from '@/constants/theme';
import { usePreferences } from '@/contexts/PreferencesContext';
import type { ConversionResult } from '@/hooks/useConverter';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';
import React from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import { s } from 'react-native-wind';

interface ResultCardProps {
  result: ConversionResult;
}

export const ResultCard: React.FC<ResultCardProps> = ({ result }) => {
  const { effectiveTheme, accentColor } = usePreferences();
  const isDark = effectiveTheme === 'dark';
  const colors = getThemeColors(isDark);
  const accentColorValue = colors.accent[accentColor];

  const handleCopy = async () => {
    try {
      await Clipboard.setStringAsync(result.formattedValue);
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      Alert.alert('Copied!', `${result.formattedValue} ${result.unitSymbol}`);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  return (
    <View
      style={[
        s`rounded-lg p-4 m-2 flex-1 min-w-[45%]`,
        {
          backgroundColor: isDark ? colors.cardHover : colors.card,
          borderWidth: 1,
          borderColor: isDark ? colors.border : colors.border,
          minHeight: 100,
        },
      ]}
    >
      <View style={s`flex-row items-start justify-between mb-2`}>
        <View style={s`flex-1`}>
          <Text
            style={[
              s`text-sm font-medium mb-1`,
              { color: isDark ? colors.textSecondary : colors.textSecondary },
            ]}
          >
            {result.unitName}
          </Text>
          <Text
            style={[
              s`text-xs`,
              { color: isDark ? colors.textTertiary : colors.textTertiary },
            ]}
          >
            {result.unitSymbol}
          </Text>
        </View>
        
        <Pressable
          onPress={handleCopy}
          style={({ pressed }) => [
            s`p-2 rounded-full`,
            {
              backgroundColor: isDark ? colors.backgroundTertiary : colors.backgroundSecondary,
              opacity: pressed ? 0.6 : 1,
            },
          ]}
          hitSlop={8}
        >
          <Ionicons
            name="copy-outline"
            size={16}
            color={accentColorValue}
          />
        </Pressable>
      </View>
      
      <Text
        style={[
          s`text-2xl font-bold`,
          { color: accentColorValue },
        ]}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {result.formattedValue}
      </Text>
    </View>
  );
};
