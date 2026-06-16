/**
 * Search Screen
 * Searchable index of all units across categories
 */

import { getThemeColors } from '@/constants/theme';
import { searchUnits, UNITS } from '@/constants/units';
import { usePreferences } from '@/contexts/PreferencesContext';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { s } from 'react-native-wind';

export default function Search() {
  const { effectiveTheme, accentColor } = usePreferences();
  const isDark = effectiveTheme === 'dark';
  const colors = getThemeColors(isDark);
  const accentColorValue = colors.accent[accentColor];
  const router = useRouter();
  
  const [searchQuery, setSearchQuery] = useState('');

  const results = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return searchUnits(searchQuery);
  }, [searchQuery]);

  const handleUnitPress = (unitId: string, categoryId: string) => {
    router.push({
      pathname: `/convert/${categoryId}`,
      params: { unit: unitId },
    } as any);
  };

  return (
    <SafeAreaView
      style={[
        s`flex-1`,
        { backgroundColor: isDark ? colors.background : colors.background },
      ]}
      edges={['bottom']}
    >
      {/* Search Input */}
      <View style={s`px-4 pt-4 pb-2`}>
        <View
          style={[
            s`flex-row items-center rounded-xl px-4 py-3`,
            {
              backgroundColor: isDark ? colors.card : colors.card,
              borderWidth: 1,
              borderColor: isDark ? colors.border : colors.border,
            },
          ]}
        >
          <Ionicons
            name="search"
            size={20}
            color={colors.textSecondary}
            style={s`mr-2`}
          />
          
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search for any unit..."
            placeholderTextColor={colors.textTertiary}
            autoFocus
            style={[
              s`flex-1 text-base`,
              { color: isDark ? colors.text : colors.text },
            ]}
          />
          
          {searchQuery.length > 0 && (
            <Pressable onPress={() => setSearchQuery('')} hitSlop={8}>
              <Ionicons
                name="close-circle"
                size={20}
                color={colors.textSecondary}
              />
            </Pressable>
          )}
        </View>
        
        <Text
          style={[
            s`text-xs mt-2`,
            { color: colors.textTertiary },
          ]}
        >
          {results.length > 0
            ? `Found ${results.length} unit${results.length === 1 ? '' : 's'}`
            : searchQuery.length > 0
            ? 'No units found'
            : 'Search for units like "meter", "kilogram", "celsius"...'}
        </Text>
      </View>

      {/* Results List */}
      <FlatList
        data={results}
        keyExtractor={(item) => `${item.category}-${item.id}`}
        renderItem={({ item }) => {
          const categoryInfo = UNITS[item.category];
          const categoryColor = colors.accent[categoryInfo.color as keyof typeof colors.accent] || accentColorValue;
          
          return (
            <Pressable
              onPress={() => handleUnitPress(item.id, item.category)}
              style={({ pressed }) => [
                s`px-4 py-4 border-b`,
                {
                  borderBottomColor: isDark ? colors.border : colors.divider,
                  backgroundColor: pressed
                    ? (isDark ? colors.cardHover : colors.backgroundSecondary)
                    : 'transparent',
                },
              ]}
            >
              <View style={s`flex-row items-start justify-between`}>
                <View style={s`flex-1 mr-3`}>
                  <Text
                    style={[
                      s`text-base font-semibold mb-1`,
                      { color: isDark ? colors.text : colors.text },
                    ]}
                  >
                    {item.name}
                  </Text>
                  
                  <Text
                    style={[
                      s`text-sm mb-2`,
                      { color: isDark ? colors.textSecondary : colors.textSecondary },
                    ]}
                  >
                    {item.symbol}
                  </Text>
                  
                  <View style={s`flex-row items-center`}>
                    <Ionicons
                      name={categoryInfo.icon as any}
                      size={14}
                      color={categoryColor}
                      style={s`mr-1`}
                    />
                    <Text
                      style={[
                        s`text-xs`,
                        { color: categoryColor },
                      ]}
                    >
                      {categoryInfo.name}
                    </Text>
                  </View>
                </View>
                
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={colors.textTertiary}
                />
              </View>
            </Pressable>
          );
        }}
        ListEmptyComponent={
          searchQuery.length > 0 ? (
            <View style={s`items-center py-12`}>
              <Ionicons
                name="search-outline"
                size={48}
                color={colors.textTertiary}
                style={s`mb-4`}
              />
              <Text
                style={[
                  s`text-base font-medium mb-2`,
                  { color: isDark ? colors.text : colors.text },
                ]}
              >
                No units found
              </Text>
              <Text
                style={[
                  s`text-sm text-center px-8`,
                  { color: colors.textSecondary },
                ]}
              >
                Try searching for different keywords or browse categories from the menu
              </Text>
            </View>
          ) : (
            <View style={s`items-center py-12`}>
              <Ionicons
                name="search"
                size={48}
                color={colors.textTertiary}
                style={s`mb-4`}
              />
              <Text
                style={[
                  s`text-base font-medium mb-2`,
                  { color: isDark ? colors.text : colors.text },
                ]}
              >
                Search 1000+ Units
              </Text>
              <Text
                style={[
                  s`text-sm text-center px-8`,
                  { color: colors.textSecondary },
                ]}
              >
                Find any unit across all categories - from meters to parsecs, bytes to terabytes
              </Text>
            </View>
          )
        }
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}
