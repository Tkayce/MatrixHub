/**
 * UnitPicker Component
 * Searchable modal for selecting units
 */

import { getThemeColors } from '@/constants/theme';
import type { Unit } from '@/constants/units';
import { usePreferences } from '@/contexts/PreferencesContext';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import React, { useMemo, useState } from 'react';
import { FlatList, Modal, Pressable, Text, TextInput, View } from 'react-native';
import { s } from 'react-native-wind';

interface UnitPickerProps {
  visible: boolean;
  units: Unit[];
  selectedUnit: string;
  onSelect: (unitId: string) => void;
  onClose: () => void;
  title?: string;
}

export const UnitPicker: React.FC<UnitPickerProps> = ({
  visible,
  units,
  selectedUnit,
  onSelect,
  onClose,
  title = 'Select Unit',
}) => {
  const { effectiveTheme, accentColor } = usePreferences();
  const isDark = effectiveTheme === 'dark';
  const colors = getThemeColors(isDark);
  const accentColorValue = colors.accent[accentColor];
  
  const [searchQuery, setSearchQuery] = useState('');

  const filteredUnits = useMemo(() => {
    if (!searchQuery.trim()) return units;
    
    const lowerQuery = searchQuery.toLowerCase();
    return units.filter(unit =>
      unit.name.toLowerCase().includes(lowerQuery) ||
      unit.symbol.toLowerCase().includes(lowerQuery) ||
      unit.keywords.some(keyword => keyword.includes(lowerQuery))
    );
  }, [units, searchQuery]);

  const handleSelect = (unitId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onSelect(unitId);
    setSearchQuery('');
    onClose();
  };

  const handleClose = () => {
    setSearchQuery('');
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={handleClose}
    >
      <View
        style={[
          s`flex-1 justify-end`,
          { backgroundColor: 'rgba(0, 0, 0, 0.5)' },
        ]}
      >
        <Pressable style={s`flex-1`} onPress={handleClose} />
        
        <View
          style={[
            s`rounded-t-3xl`,
            {
              backgroundColor: isDark ? colors.background : colors.background,
              maxHeight: '80%',
            },
          ]}
        >
          {/* Header */}
          <View
            style={[
              s`flex-row items-center justify-between p-4 border-b`,
              { borderBottomColor: isDark ? colors.border : colors.border },
            ]}
          >
            <Text
              style={[
                s`text-lg font-bold`,
                { color: isDark ? colors.text : colors.text },
              ]}
            >
              {title}
            </Text>
            
            <Pressable onPress={handleClose} hitSlop={8}>
              <Ionicons
                name="close"
                size={24}
                color={colors.textSecondary}
              />
            </Pressable>
          </View>
          
          {/* Search */}
          <View style={s`px-4 pt-3 pb-2`}>
            <View
              style={[
                s`flex-row items-center rounded-xl px-3 py-2`,
                {
                  backgroundColor: isDark ? colors.card : colors.backgroundSecondary,
                  borderWidth: 1,
                  borderColor: isDark ? colors.border : colors.border,
                },
              ]}
            >
              <Ionicons
                name="search"
                size={18}
                color={colors.textSecondary}
                style={s`mr-2`}
              />
              
              <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search units..."
                placeholderTextColor={colors.textTertiary}
                style={[
                  s`flex-1 text-base`,
                  { color: isDark ? colors.text : colors.text },
                ]}
              />
              
              {searchQuery.length > 0 && (
                <Pressable onPress={() => setSearchQuery('')} hitSlop={8}>
                  <Ionicons
                    name="close-circle"
                    size={18}
                    color={colors.textSecondary}
                  />
                </Pressable>
              )}
            </View>
          </View>
          
          {/* Units List */}
          <FlatList
            data={filteredUnits}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => {
              const isSelected = item.id === selectedUnit;
              
              return (
                <Pressable
                  onPress={() => handleSelect(item.id)}
                  style={({ pressed }) => [
                    s`flex-row items-center justify-between px-4 py-3 border-b`,
                    {
                      borderBottomColor: isDark ? colors.border : colors.divider,
                      backgroundColor: isSelected
                        ? (isDark ? colors.cardHover : colors.backgroundTertiary)
                        : pressed
                        ? (isDark ? colors.card : colors.backgroundSecondary)
                        : 'transparent',
                    },
                  ]}
                >
                  <View style={s`flex-1`}>
                    <Text
                      style={[
                        s`text-base font-medium mb-1`,
                        { color: isSelected ? accentColorValue : (isDark ? colors.text : colors.text) },
                      ]}
                    >
                      {item.name}
                    </Text>
                    <Text
                      style={[
                        s`text-sm`,
                        { color: isDark ? colors.textSecondary : colors.textSecondary },
                      ]}
                    >
                      {item.symbol}
                    </Text>
                  </View>
                  
                  {isSelected && (
                    <Ionicons
                      name="checkmark-circle"
                      size={24}
                      color={accentColorValue}
                    />
                  )}
                </Pressable>
              );
            }}
            ListEmptyComponent={
              <View style={s`items-center py-8`}>
                <Text
                  style={[
                    s`text-base`,
                    { color: colors.textSecondary },
                  ]}
                >
                  No units found
                </Text>
              </View>
            }
          />
        </View>
      </View>
    </Modal>
  );
};
