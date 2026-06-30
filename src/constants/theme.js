// src/constants/theme.js

export const COLORS = {
  primary: '#4F46E5',     // Indigo
  secondary: '#7C3AED',   // Purple
  background: '#F8FAFC',  // Slate 50
  card: '#FFFFFF',
  text: '#0F172A',        // Slate 900
  textSecondary: '#64748B', // Slate 500
  textMuted: '#94A3B8',    // Slate 400
  success: '#22C55E',     // Green
  warning: '#F59E0B',     // Amber
  danger: '#EF4444',      // Red
  border: '#E2E8F0',      // Slate 200
  white: '#FFFFFF',
  lightGray: '#F1F5F9',   // Slate 100
  primaryLight: '#EEF2FF', // Indigo 50
  secondaryLight: '#F5F3FF', // Purple 50
};

export const SHADOWS = {
  soft: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  medium: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 5,
  },
  premium: {
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 8,
  }
};

export const BORDER_RADIUS = {
  small: 8,
  medium: 12,
  large: 20,
  extraLarge: 28,
  round: 9999,
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const FONTS = {
  // We use standard React Native system fonts but with modern styling configuration
  light: 'System',
  regular: 'System',
  medium: 'System',
  bold: 'System',
};
