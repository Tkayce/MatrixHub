/**
 * Settings Screen
 * User preferences including theme, notation, and defaults
 */

import { ThemeToggle } from '@/components/ThemeToggle';
import { getThemeColors, type AccentColor } from '@/constants/theme';
import { usePreferences } from '@/contexts/PreferencesContext';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import * as Linking from 'expo-linking';
import React from 'react';
import { Alert, Pressable, ScrollView, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { s } from 'react-native-wind';

const ACCENT_COLORS: Array<{ key: AccentColor; name: string; icon: string }> = [
  { key: 'cyan', name: 'Cyan', icon: 'water' },
  { key: 'violet', name: 'Violet', icon: 'flower' },
  { key: 'pink', name: 'Pink', icon: 'heart' },
  { key: 'green', name: 'Green', icon: 'leaf' },
  { key: 'amber', name: 'Amber', icon: 'sunny' },
];

export default function Settings() {
  const {
    effectiveTheme,
    scientificNotation,
    toggleScientificNotation,
    decimalPrecision,
    setDecimalPrecision,
    accentColor,
    setAccentColor,
    resetToDefaults,
  } = usePreferences();
  
  const isDark = effectiveTheme === 'dark';
  const colors = getThemeColors(isDark);
  const currentAccentColor = colors.accent[accentColor];

  const handleResetDefaults = () => {
    Alert.alert(
      'Reset to Defaults',
      'This will reset all preferences to their default values. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await resetToDefaults();
            await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            Alert.alert('Reset Complete', 'All settings have been reset to defaults');
          },
        },
      ]
    );
  };

  const handlePrecisionChange = (delta: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setDecimalPrecision(decimalPrecision + delta);
  };

  const handleAccentColorChange = (color: AccentColor) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setAccentColor(color);
  };

  return (
    <SafeAreaView
      style={[
        s`flex-1`,
        { backgroundColor: isDark ? colors.background : colors.background },
      ]}
      edges={['bottom']}
    >
      <ScrollView
        style={s`flex-1`}
        showsVerticalScrollIndicator={false}
      >
        {/* Theme Section */}
        <View style={s`px-4 pt-4 pb-2`}>
          <Text
            style={[
              s`text-xs font-semibold mb-3 uppercase`,
              { color: colors.textTertiary },
            ]}
          >
            Appearance
          </Text>
          
          <ThemeToggle />
        </View>

        {/* Accent Color Section */}
        <View style={s`px-4 pt-6 pb-2`}>
          <Text
            style={[
              s`text-xs font-semibold mb-3 uppercase`,
              { color: colors.textTertiary },
            ]}
          >
            Accent Color
          </Text>
          
          <View
            style={[
              s`rounded-xl p-4`,
              {
                backgroundColor: isDark ? colors.card : colors.card,
                borderWidth: 1,
                borderColor: isDark ? colors.border : colors.border,
              },
            ]}
          >
            <View style={s`flex-row flex-wrap -m-1`}>
              {ACCENT_COLORS.map((color) => {
                const colorValue = colors.accent[color.key];
                const isSelected = accentColor === color.key;
                
                return (
                  <Pressable
                    key={color.key}
                    onPress={() => handleAccentColorChange(color.key)}
                    style={({ pressed }) => [
                      s`m-1 rounded-xl p-3 flex-1 min-w-[30%] items-center`,
                      {
                        backgroundColor: isSelected
                          ? (isDark ? colors.backgroundTertiary : colors.backgroundSecondary)
                          : isDark ? colors.backgroundSecondary : colors.backgroundTertiary,
                        borderWidth: 2,
                        borderColor: isSelected ? colorValue : 'transparent',
                        opacity: pressed ? 0.7 : 1,
                      },
                    ]}
                  >
                    <Ionicons
                      name={color.icon as any}
                      size={24}
                      color={colorValue}
                      style={s`mb-2`}
                    />
                    <Text
                      style={[
                        s`text-xs font-medium`,
                        { color: isSelected ? colorValue : colors.textSecondary },
                      ]}
                    >
                      {color.name}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>

        {/* Display Preferences Section */}
        <View style={s`px-4 pt-6 pb-2`}>
          <Text
            style={[
              s`text-xs font-semibold mb-3 uppercase`,
              { color: colors.textTertiary },
            ]}
          >
            Display Preferences
          </Text>
          
          {/* Scientific Notation Toggle */}
          <View
            style={[
              s`flex-row items-center justify-between p-4 rounded-xl mb-3`,
              {
                backgroundColor: isDark ? colors.card : colors.card,
                borderWidth: 1,
                borderColor: isDark ? colors.border : colors.border,
              },
            ]}
          >
            <View style={s`flex-1 mr-3`}>
              <Text
                style={[
                  s`text-base font-semibold mb-1`,
                  { color: isDark ? colors.text : colors.text },
                ]}
              >
                Scientific Notation
              </Text>
              <Text
                style={[
                  s`text-xs`,
                  { color: isDark ? colors.textSecondary : colors.textSecondary },
                ]}
              >
                {scientificNotation ? 'e.g., 1.23e+5' : 'e.g., 123,000'}
              </Text>
            </View>
            
            <Switch
              value={scientificNotation}
              onValueChange={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                toggleScientificNotation();
              }}
              trackColor={{
                false: colors.border,
                true: currentAccentColor,
              }}
              thumbColor={scientificNotation ? colors.text : colors.background}
              ios_backgroundColor={colors.border}
            />
          </View>

          {/* Decimal Precision */}
          <View
            style={[
              s`p-4 rounded-xl`,
              {
                backgroundColor: isDark ? colors.card : colors.card,
                borderWidth: 1,
                borderColor: isDark ? colors.border : colors.border,
              },
            ]}
          >
            <Text
              style={[
                s`text-base font-semibold mb-1`,
                { color: isDark ? colors.text : colors.text },
              ]}
            >
              Decimal Precision
            </Text>
            <Text
              style={[
                s`text-xs mb-4`,
                { color: isDark ? colors.textSecondary : colors.textSecondary },
              ]}
            >
              Number of decimal places to display
            </Text>
            
            <View style={s`flex-row items-center justify-between`}>
              <Pressable
                onPress={() => handlePrecisionChange(-1)}
                disabled={decimalPrecision <= 0}
                style={({ pressed }) => [
                  s`w-12 h-12 rounded-full items-center justify-center`,
                  {
                    backgroundColor: isDark ? colors.backgroundTertiary : colors.backgroundSecondary,
                    opacity: (pressed || decimalPrecision <= 0) ? 0.5 : 1,
                  },
                ]}
              >
                <Ionicons
                  name="remove"
                  size={24}
                  color={currentAccentColor}
                />
              </Pressable>
              
              <View style={s`items-center`}>
                <Text
                  style={[
                    s`text-4xl font-bold`,
                    { color: currentAccentColor },
                  ]}
                >
                  {decimalPrecision}
                </Text>
                <Text
                  style={[
                    s`text-xs mt-1`,
                    { color: colors.textSecondary },
                  ]}
                >
                  decimal places
                </Text>
              </View>
              
              <Pressable
                onPress={() => handlePrecisionChange(1)}
                disabled={decimalPrecision >= 10}
                style={({ pressed }) => [
                  s`w-12 h-12 rounded-full items-center justify-center`,
                  {
                    backgroundColor: isDark ? colors.backgroundTertiary : colors.backgroundSecondary,
                    opacity: (pressed || decimalPrecision >= 10) ? 0.5 : 1,
                  },
                ]}
              >
                <Ionicons
                  name="add"
                  size={24}
                  color={currentAccentColor}
                />
              </Pressable>
            </View>
          </View>
        </View>

        {/* Privacy Policy Section */}
        <View style={s`px-4 pt-6 pb-2`}>
          <Text
            style={[
              s`text-xs font-semibold mb-3 uppercase`,
              { color: colors.textTertiary },
            ]}
          >
            Privacy
          </Text>
          <View
            style={[
              s`rounded-xl p-4 mb-2`,
              {
                backgroundColor: isDark ? colors.card : colors.card,
                borderWidth: 1,
                borderColor: isDark ? colors.border : colors.border,
              },
            ]}
          >
            <Pressable
              onPress={() => {
                // Open privacy policy markdown file in browser or markdown viewer
                // You can replace this with your preferred method
                // For now, open as a web link (if hosted) or show alert
                // Example: Linking.openURL('https://yourdomain.com/privacy')
                Linking.openURL('https://sites.google.com/view/matrixhubb/home');
              }}
              style={({ pressed }) => [
                s`flex-row items-center`,
                { opacity: pressed ? 0.7 : 1 },
              ]}
            >
              <Ionicons name="document-text-outline" size={20} color={currentAccentColor} style={s`mr-2`} />
              <Text style={[s`text-base font-semibold`, { color: currentAccentColor }]}>View Privacy Policy</Text>
            </Pressable>
            <Text style={[s`text-xs mt-2`, { color: colors.textTertiary }]}>Your privacy is important. No personal data is collected or shared.</Text>
          </View>
        </View>
        {/* About Section */}
        <View style={s`px-4 pt-6 pb-2`}>
          <Text
            style={[
              s`text-xs font-semibold mb-3 uppercase`,
              { color: colors.textTertiary },
            ]}
          >
            About
          </Text>
          
          <View
            style={[
              s`rounded-xl p-4`,
              {
                backgroundColor: isDark ? colors.card : colors.card,
                borderWidth: 1,
                borderColor: isDark ? colors.border : colors.border,
              },
            ]}
          >
            <View style={s`flex-row items-center mb-3`}>
              <View
                style={[
                  s`w-12 h-12 rounded-xl items-center justify-center mr-3`,
                  { backgroundColor: currentAccentColor },
                ]}
              >
                <Ionicons
                  name="grid"
                  size={24}
                  color={isDark ? colors.background : colors.text}
                />
              </View>
              <View>
                <Text
                  style={[
                    s`text-lg font-bold`,
                    { color: isDark ? colors.text : colors.text },
                  ]}
                >
                  MatrixHub
                </Text>
                <Text
                  style={[
                    s`text-xs`,
                    { color: colors.textSecondary },
                  ]}
                >
                  Version 1.0.0
                </Text>
              </View>
            </View>
            
            <Text
              style={[
                s`text-sm mb-2`,
                { color: isDark ? colors.textSecondary : colors.textSecondary },
              ]}
            >
              High-density omni-conversion engine for instant, multi-system translations.
            </Text>
            
            <Text
              style={[
                s`text-xs`,
                { color: colors.textTertiary },
              ]}
            >
              200+ units • 15 categories • Live matrix conversion
            </Text>
          </View>
        </View>

        {/* Reset Section */}
        <View style={s`px-4 py-6`}>
          <Pressable
            onPress={handleResetDefaults}
            style={({ pressed }) => [
              s`rounded-xl p-4 items-center`,
              {
                backgroundColor: isDark ? colors.card : colors.card,
                borderWidth: 1,
                borderColor: colors.error,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
          >
            <Text
              style={[
                s`text-base font-semibold`,
                { color: colors.error },
              ]}
            >
              Reset to Defaults
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
