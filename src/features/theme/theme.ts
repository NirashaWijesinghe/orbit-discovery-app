export interface ColorTokens {
  background: string;
  surface: string;
  surfaceSubtle: string;
  card: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  primary: string;
  primaryLight: string;
  primaryDark: string;
  accent: string;
  danger: string;
  success: string;
  favourite: string;
  inputBackground: string;
  placeholder: string;
  headerBackground: string;
  tabBarBackground: string;
  badgeBackground: string;
}

export const lightColors: ColorTokens = {
  background: '#F1F5F9',
  surface: '#FFFFFF',
  surfaceSubtle: '#F8FAFC',
  card: '#FFFFFF',
  border: '#E2E8F0',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#94A3B8',
  primary: '#2563EB',
  primaryLight: '#3B82F6',
  primaryDark: '#1D4ED8',
  accent: '#F59E0B',
  danger: '#EF4444',
  success: '#10B981',
  favourite: '#EF4444',
  inputBackground: '#FFFFFF',
  placeholder: '#94A3B8',
  headerBackground: '#FFFFFF',
  tabBarBackground: '#FFFFFF',
  badgeBackground: '#EFF6FF',
};

export const darkColors: ColorTokens = {
  background: '#0B0F19',
  surface: '#111827',
  surfaceSubtle: '#1E293B',
  card: '#151D30',
  border: '#1F293D',
  textPrimary: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textMuted: '#64748B',
  primary: '#38BDF8',
  primaryLight: '#60A5FA',
  primaryDark: '#0284C7',
  accent: '#FBBF24',
  danger: '#F87171',
  success: '#34D399',
  favourite: '#F87171',
  inputBackground: '#1E293B',
  placeholder: '#64748B',
  headerBackground: '#0F172A',
  tabBarBackground: '#0F172A',
  badgeBackground: '#172554',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const typography = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  title: 28,
  hero: 34,
};

export const layout = {
  minTouchTarget: 48, // Touch targets must be >= 48dp/44pt
  borderRadius: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
  },
};
