/**
 * MatrixHub Theme System
 * Dual theme support: Midnight-OLED (dark) and Clean Minimal (light)
 */

export const colors = {
  dark: {
    // Backgrounds
    background: '#000000',
    backgroundSecondary: '#0A0A0A',
    backgroundTertiary: '#121212',
    card: '#1A1A1A',
    cardHover: '#252525',
    
    // Text
    text: '#FFFFFF',
    textSecondary: '#B3B3B3',
    textTertiary: '#808080',
    
    // Accents (Neon)
    accent: {
      cyan: '#22D3EE',      // cyan-400
      violet: '#A78BFA',    // violet-400
      pink: '#F472B6',      // pink-400
      green: '#4ADE80',     // green-400
      amber: '#FBBF24',     // amber-400
    },
    
    // UI Elements
    border: '#2A2A2A',
    borderFocus: '#22D3EE',
    divider: '#1F1F1F',
    shadow: 'rgba(0, 0, 0, 0.6)',
    
    // Status
    success: '#10B981',
    error: '#EF4444',
    warning: '#F59E0B',
    info: '#3B82F6',
  },
  
  light: {
    // Backgrounds
    background: '#FFFFFF',
    backgroundSecondary: '#F8F9FA',
    backgroundTertiary: '#F3F4F6',
    card: '#FFFFFF',
    cardHover: '#F9FAFB',
    
    // Text
    text: '#111827',
    textSecondary: '#4B5563',
    textTertiary: '#9CA3AF',
    
    // Accents (Darker for contrast)
    accent: {
      cyan: '#0891B2',      // cyan-600
      violet: '#7C3AED',    // violet-600
      pink: '#DB2777',      // pink-600
      green: '#059669',     // green-600
      amber: '#D97706',     // amber-600
    },
    
    // UI Elements
    border: '#E5E7EB',
    borderFocus: '#0891B2',
    divider: '#F3F4F6',
    shadow: 'rgba(0, 0, 0, 0.1)',
    
    // Status
    success: '#059669',
    error: '#DC2626',
    warning: '#D97706',
    info: '#2563EB',
  },
};

export const typography = {
  fontSizes: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
  },
  
  fontWeights: {
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    extrabold: '800' as const,
  },
  
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
};

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 20,
  full: 9999,
};

export const shadows = {
  dark: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.3,
      shadowRadius: 2,
      elevation: 2,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.4,
      shadowRadius: 4,
      elevation: 4,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.5,
      shadowRadius: 8,
      elevation: 8,
    },
  },
  light: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 2,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 4,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 8,
    },
  },
};

/**
 * Get themed colors based on dark mode state
 */
export const getThemeColors = (isDark: boolean) => {
  return isDark ? colors.dark : colors.light;
};

/**
 * Get themed shadows based on dark mode state
 */
export const getThemeShadows = (isDark: boolean) => {
  return isDark ? shadows.dark : shadows.light;
};

/**
 * Theme type for TypeScript
 */
export type ThemeColors = typeof colors.dark;
export type AccentColor = keyof typeof colors.dark.accent;
