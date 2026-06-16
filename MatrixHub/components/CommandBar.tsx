/**
 * CommandBar Component
 * Natural language input for quick conversions
 */

import { getThemeColors } from '@/constants/theme';
import { usePreferences } from '@/contexts/PreferencesContext';
import { looksLikeConversion, parseConversionQuery, suggestCorrections } from '@/utils/nlParser';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { s } from 'react-native-wind';

export const CommandBar: React.FC = () => {
  const { effectiveTheme, accentColor } = usePreferences();
  const isDark = effectiveTheme === 'dark';
  const colors = getThemeColors(isDark);
  const accentColorValue = colors.accent[accentColor];
  const router = useRouter();
  
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = () => {
    if (!query.trim()) return;

    const parsed = parseConversionQuery(query);
    
    if (parsed) {
      // Navigate to category with pre-filled values
      router.push({
        pathname: `/convert/${parsed.category}` as any,
        params: {
          value: parsed.value.toString(),
          unit: parsed.fromUnit,
          targetUnit: parsed.toUnit,
        },
      } as any);
      setQuery('');
      setError(null);
    } else {
      // Show error with suggestions
      if (looksLikeConversion(query)) {
        const suggestions = suggestCorrections(query);
        setError(suggestions[0] || 'Unable to parse conversion');
      } else {
        setError('Try: "50 kg to lbs" or "100 km to miles"');
      }
    }
  };

  const handleClear = () => {
    setQuery('');
    setError(null);
  };

  return (
    <View style={s`px-4 py-3`}>
      <View
        style={[
          s`flex-row items-center rounded-xl px-4 py-3`,
          {
            backgroundColor: isDark ? colors.card : colors.card,
            borderWidth: 2,
            borderColor: isFocused ? accentColorValue : (isDark ? colors.border : colors.border),
          },
        ]}
      >
        <Ionicons
          name="search"
          size={20}
          color={isFocused ? accentColorValue : colors.textSecondary}
          style={s`mr-2`}
        />
        
        <TextInput
          value={query}
          onChangeText={(text) => {
            setQuery(text);
            if (error) setError(null);
          }}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onSubmitEditing={handleSubmit}
          placeholder="50 kg to lbs, 100 km to miles..."
          placeholderTextColor={colors.textTertiary}
          returnKeyType="search"
          style={[
            s`flex-1 text-base`,
            { color: isDark ? colors.text : colors.text },
          ]}
        />
        
        {query.length > 0 && (
          <Pressable onPress={handleClear} hitSlop={8}>
            <Ionicons
              name="close-circle"
              size={20}
              color={colors.textSecondary}
            />
          </Pressable>
        )}
      </View>
      
      {error && (
        <View style={s`mt-2 px-2`}>
          <Text
            style={[
              s`text-xs`,
              { color: colors.warning },
            ]}
          >
            {error}
          </Text>
        </View>
      )}
      
      {!error && query.length === 0 && (
        <View style={s`mt-2 px-2`}>
          <Text
            style={[
              s`text-xs`,
              { color: colors.textTertiary },
            ]}
          >
            Type a conversion like "50 kg to lbs" or browse categories below
          </Text>
        </View>
      )}
    </View>
  );
};
