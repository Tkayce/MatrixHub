/**
 * MatrixHub Preferences Context
 * Manages theme, scientific notation, accent color, and unit preferences
 */

import type { AccentColor } from '@/constants/theme';
import type { CategoryType } from '@/constants/units';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';

const STORAGE_KEY = '@matrixhub:preferences';

interface Preferences {
  isDarkMode: boolean | null; // null = follow system
  scientificNotation: boolean;
  decimalPrecision: number;
  accentColor: AccentColor;
  preferredUnits: Partial<Record<CategoryType, string>>;
}

interface PreferencesContextType extends Preferences {
  // Theme
  toggleTheme: () => void;
  setThemeMode: (mode: 'light' | 'dark' | 'system') => void;
  effectiveTheme: 'light' | 'dark';
  
  // Display
  toggleScientificNotation: () => void;
  setDecimalPrecision: (precision: number) => void;
  
  // Accent
  setAccentColor: (color: AccentColor) => void;
  
  // Units
  setPreferredUnit: (category: CategoryType, unitId: string) => void;
  getPreferredUnit: (category: CategoryType) => string | undefined;
  
  // Utility
  resetToDefaults: () => Promise<void>;
  isLoading: boolean;
}

const defaultPreferences: Preferences = {
  isDarkMode: null, // Follow system by default
  scientificNotation: false,
  decimalPrecision: 4,
  accentColor: 'cyan',
  preferredUnits: {},
};

const PreferencesContext = createContext<PreferencesContextType | undefined>(undefined);

export const PreferencesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [preferences, setPreferences] = useState<Preferences>(defaultPreferences);
  const [isLoading, setIsLoading] = useState(true);

  // Determine effective theme based on user preference or system
  const effectiveTheme: 'light' | 'dark' = 
    preferences.isDarkMode === null
      ? (systemColorScheme === 'dark' ? 'dark' : 'light')
      : preferences.isDarkMode
      ? 'dark'
      : 'light';

  // Load preferences from AsyncStorage on mount
  useEffect(() => {
    loadPreferences();
  }, []);

  const loadPreferences = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setPreferences({ ...defaultPreferences, ...parsed });
      }
    } catch (error) {
      console.error('Failed to load preferences:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const savePreferences = async (newPreferences: Preferences) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newPreferences));
      setPreferences(newPreferences);
    } catch (error) {
      console.error('Failed to save preferences:', error);
    }
  };

  const toggleTheme = useCallback(() => {
    const newPreferences = {
      ...preferences,
      isDarkMode: effectiveTheme === 'dark' ? false : true,
    };
    savePreferences(newPreferences);
  }, [preferences, effectiveTheme]);

  const setThemeMode = useCallback((mode: 'light' | 'dark' | 'system') => {
    const newPreferences = {
      ...preferences,
      isDarkMode: mode === 'system' ? null : mode === 'dark',
    };
    savePreferences(newPreferences);
  }, [preferences]);

  const toggleScientificNotation = useCallback(() => {
    const newPreferences = {
      ...preferences,
      scientificNotation: !preferences.scientificNotation,
    };
    savePreferences(newPreferences);
  }, [preferences]);

  const setDecimalPrecision = useCallback((precision: number) => {
    const newPreferences = {
      ...preferences,
      decimalPrecision: Math.max(0, Math.min(10, precision)),
    };
    savePreferences(newPreferences);
  }, [preferences]);

  const setAccentColor = useCallback((color: AccentColor) => {
    const newPreferences = {
      ...preferences,
      accentColor: color,
    };
    savePreferences(newPreferences);
  }, [preferences]);

  const setPreferredUnit = useCallback((category: CategoryType, unitId: string) => {
    const newPreferences = {
      ...preferences,
      preferredUnits: {
        ...preferences.preferredUnits,
        [category]: unitId,
      },
    };
    savePreferences(newPreferences);
  }, [preferences]);

  const getPreferredUnit = useCallback((category: CategoryType): string | undefined => {
    return preferences.preferredUnits[category];
  }, [preferences]);

  const resetToDefaults = useCallback(async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      setPreferences(defaultPreferences);
    } catch (error) {
      console.error('Failed to reset preferences:', error);
    }
  }, []);

  const value: PreferencesContextType = {
    ...preferences,
    effectiveTheme,
    toggleTheme,
    setThemeMode,
    toggleScientificNotation,
    setDecimalPrecision,
    setAccentColor,
    setPreferredUnit,
    getPreferredUnit,
    resetToDefaults,
    isLoading,
  };

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
};

export const usePreferences = () => {
  const context = useContext(PreferencesContext);
  if (!context) {
    throw new Error('usePreferences must be used within PreferencesProvider');
  }
  return context;
};
