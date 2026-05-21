/**
 * Foodsol Design System Theme Tokens
 * Fully localized for Uganda (UGX, 🇺🇬)
 */

export const COLORS = {
  // Brand Colors
  primary: '#00B66E',      // Vibrant green from mockups
  primaryLight: '#E8F8F1', // Light green tint
  primaryDark: '#008F56',  // Deep green for active states/pressed buttons
  
  // Neutral Colors
  white: '#FFFFFF',
  background: '#F9FAFB',  // Very soft grey
  cardBackground: '#FFFFFF',
  textDark: '#111827',    // Sleek dark charcoal
  textMuted: '#6B7280',   // Muted grey for descriptions
  textLight: '#9CA3AF',   // Very light grey
  border: '#E5E7EB',       // Light grey border
  borderLight: '#F3F4F6',  // Extra light border
  
  // Status Colors
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',
  
  // Accent Colors
  accentYellow: '#FBBF24', // Warm gold
  accentRed: '#F87171',    // Soft coral red
  accentOrange: '#FB923C', // Warm orange
  
  // Social Login Colors
  googleBorder: '#D1D5DB',
  appleBackground: '#000000',
  appleText: '#FFFFFF',
};

export const TYPOGRAPHY = {
  fontFamily: 'System',
  
  // Font Sizes
  sizes: {
    xs: 11,
    sm: 13,
    base: 15,
    lg: 18,
    xl: 22,
    xxl: 26,
    title: 32,
  },
  
  // Font Weights
  weights: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    black: '800',
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  safeAreaTop: 48,
  safeAreaBottom: 24,
};

export const SHADOWS = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
};

export const BORDER_RADIUS = {
  sm: 6,
  md: 12,
  lg: 18,
  xl: 24,
  pill: 9999,
};

// Ugandan Localization Helpers
export const LOCALIZATION = {
  currencyCode: 'UGX',
  currencySymbol: 'USh',
  countryCode: '+256',
  countryFlag: '🇺🇬',
  countryName: 'Uganda',
  formatCurrency: (amount) => {
    return `USh ${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
  },
  defaultLocation: '47 Ladoke Akintola St, Kampala',
};

export default {
  COLORS,
  TYPOGRAPHY,
  SPACING,
  SHADOWS,
  BORDER_RADIUS,
  LOCALIZATION,
};
