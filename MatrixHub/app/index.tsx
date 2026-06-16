/**
 * MatrixHub Dashboard
 * Main screen with CommandBar and Bento Grid of categories
 */

import { BentoCard } from '@/components/BentoCard';
import { CommandBar } from '@/components/CommandBar';
import { getThemeColors } from '@/constants/theme';
import { getFeaturedCategories, type CategoryType } from '@/constants/units';
import { usePreferences } from '@/contexts/PreferencesContext';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { s } from 'react-native-wind';

export default function Index() {
  const { effectiveTheme } = usePreferences();
  const isDark = effectiveTheme === 'dark';
  const colors = getThemeColors(isDark);
  const router = useRouter();

  const featuredCategories = getFeaturedCategories();

  const handleCategoryPress = (category: CategoryType) => {
    router.push(`/convert/${category}` as any);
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
        {/* CommandBar */}
        <View style={s`pt-2`}>
          <CommandBar />
        </View>

        {/* Featured Categories Header */}
        <View style={s`px-4 pt-4 pb-2`}>
          <Text
            style={[
              s`text-2xl font-bold mb-1`,
              { color: isDark ? colors.text : colors.text },
            ]}
          >
            Quick Convert
          </Text>
          <Text
            style={[
              s`text-sm`,
              { color: isDark ? colors.textSecondary : colors.textSecondary },
            ]}
          >
            Select a category to start converting
          </Text>
        </View>

        {/* Bento Grid - now horizontal scroll */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={s`flex-row px-2 pb-4`}
        >
          {featuredCategories.map((category) => (
            <BentoCard
              key={category}
              category={category}
              onPress={() => handleCategoryPress(category)}
            />
          ))}
        </ScrollView>

        {/* More Categories CTA */}
        <View style={s`px-4 py-6`}>
          <View
            style={[
              s`rounded-xl p-4 items-center`,
              {
                backgroundColor: isDark ? colors.card : colors.card,
                borderWidth: 1,
                borderColor: isDark ? colors.border : colors.border,
              },
            ]}
          >
            <Text
              style={[
                s`text-base font-medium mb-2`,
                { color: isDark ? colors.text : colors.text },
              ]}
            >
              Looking for more categories?
            </Text>
            <Text
              style={[
                s`text-sm text-center`,
                { color: isDark ? colors.textSecondary : colors.textSecondary },
              ]}
            >
              Open the menu to explore all conversion categories including Speed, Pressure, Power, Frequency, and more!
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
