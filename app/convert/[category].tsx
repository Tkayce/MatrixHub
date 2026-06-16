/**
 * Category Conversion Screen
 * Dynamic route for converting units within a category
 */

import { ResultCard } from '@/components/ResultCard';
import { UnitPicker } from '@/components/UnitPicker';
import { getThemeColors } from '@/constants/theme';
import { UNITS, type CategoryType } from '@/constants/units';
import { usePreferences } from '@/contexts/PreferencesContext';
import { useConverter } from '@/hooks/useConverter';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { s } from 'react-native-wind';

export default function CategoryConversion() {
  const params = useLocalSearchParams<{
    category: CategoryType;
    value?: string;
    unit?: string;
    targetUnit?: string;
  }>();
  
  const { effectiveTheme, scientificNotation, decimalPrecision } = usePreferences();
  const isDark = effectiveTheme === 'dark';
  const colors = getThemeColors(isDark);
  const router = useRouter();

  const category = params.category as CategoryType;
  const categoryInfo = UNITS[category];

  const {
    inputValue,
    setInputValue,
    inputUnit,
    setInputUnit,
    results,
    error,
  } = useConverter(category, scientificNotation, decimalPrecision);

  const [showUnitPicker, setShowUnitPicker] = useState(false);

  // Set initial values from params
  useEffect(() => {
    if (params.value) {
      setInputValue(params.value);
    }
    if (params.unit && categoryInfo?.units.some(u => u.id === params.unit)) {
      setInputUnit(params.unit);
    }
  }, [params.value, params.unit]);

  if (!categoryInfo) {
    return (
      <View style={[s`flex-1 items-center justify-center`, { backgroundColor: colors.background }]}>
        <Text style={[s`text-base`, { color: colors.text }]}>Category not found</Text>
      </View>
    );
  }

  const selectedUnit = categoryInfo.units.find(u => u.id === inputUnit);
  const accentColor = colors.accent[categoryInfo.color as keyof typeof colors.accent] || colors.accent.cyan;

  return (
    <SafeAreaView
      style={[
        s`flex-1`,
        { backgroundColor: isDark ? colors.background : colors.background },
      ]}
      edges={['bottom']}
    >
      <KeyboardAvoidingView
        style={s`flex-1`}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={s`flex-1`}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header Info */}
          <View style={s`px-4 pt-4 pb-2`}>
            <View style={s`flex-row items-center mb-2`}>
              <Ionicons
                name={categoryInfo.icon as any}
                size={28}
                color={accentColor}
                style={s`mr-2`}
              />
              <Text
                style={[
                  s`text-2xl font-bold`,
                  { color: isDark ? colors.text : colors.text },
                ]}
              >
                {categoryInfo.name}
              </Text>
            </View>
            <Text
              style={[
                s`text-sm`,
                { color: isDark ? colors.textSecondary : colors.textSecondary },
              ]}
            >
              {categoryInfo.description}
            </Text>
          </View>

          {/* Input Section */}
          <View style={s`px-4 py-4`}>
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
              <Text
                style={[
                  s`text-sm font-medium mb-3`,
                  { color: isDark ? colors.textSecondary : colors.textSecondary },
                ]}
              >
                Convert from:
              </Text>
              
              {/* Value Input */}
              <TextInput
                value={inputValue}
                onChangeText={setInputValue}
                placeholder="Enter value"
                placeholderTextColor={colors.textTertiary}
                keyboardType="numeric"
                style={[
                  s`text-4xl font-bold mb-4`,
                  { color: accentColor },
                ]}
              />

              {/* Unit Selector */}
              <Pressable
                onPress={() => setShowUnitPicker(true)}
                style={[
                  s`flex-row items-center justify-between p-3 rounded-lg`,
                  {
                    backgroundColor: isDark ? colors.backgroundTertiary : colors.backgroundSecondary,
                  },
                ]}
              >
                <View style={s`flex-1`}>
                  <Text
                    style={[
                      s`text-base font-semibold mb-1`,
                      { color: isDark ? colors.text : colors.text },
                    ]}
                  >
                    {selectedUnit?.name || 'Select unit'}
                  </Text>
                  {selectedUnit && (
                    <Text
                      style={[
                        s`text-sm`,
                        { color: isDark ? colors.textSecondary : colors.textSecondary },
                      ]}
                    >
                      {selectedUnit.symbol}
                    </Text>
                  )}
                </View>
                <Ionicons
                  name="chevron-down"
                  size={20}
                  color={colors.textSecondary}
                />
              </Pressable>
            </View>
          </View>

          {/* Divider with Icon */}
          <View style={s`px-4 py-2 items-center`}>
            <View
              style={[
                s`w-10 h-10 rounded-full items-center justify-center`,
                { backgroundColor: isDark ? colors.card : colors.card },
              ]}
            >
              <Ionicons
                name="swap-vertical"
                size={20}
                color={accentColor}
              />
            </View>
          </View>

          {/* Results Section */}
          <View style={s`px-4 pb-4`}>
            <Text
              style={[
                s`text-sm font-medium mb-3 px-2`,
                { color: isDark ? colors.textSecondary : colors.textSecondary },
              ]}
            >
              Results ({results.length}):
            </Text>

            {error && (
              <View
                style={[
                  s`rounded-lg p-4 mb-4`,
                  { backgroundColor: isDark ? colors.card : colors.card },
                ]}
              >
                <Text style={[s`text-sm`, { color: colors.error }]}>
                  {error}
                </Text>
              </View>
            )}

            {results.length > 0 && (
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s`flex-row -m-2`}>
                {results.map((result) => (
                  <ResultCard key={result.unitId} result={result} />
                ))}
              </ScrollView>
            )}

            {!error && results.length === 0 && inputValue && (
              <View style={s`items-center py-8`}>
                <Text
                  style={[
                    s`text-base`,
                    { color: colors.textSecondary },
                  ]}
                >
                  Enter a value to see conversions
                </Text>
              </View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Unit Picker Modal */}
      <UnitPicker
        visible={showUnitPicker}
        units={categoryInfo.units}
        selectedUnit={inputUnit}
        onSelect={setInputUnit}
        onClose={() => setShowUnitPicker(false)}
        title={`Select ${categoryInfo.name} Unit`}
      />
    </SafeAreaView>
  );
}
