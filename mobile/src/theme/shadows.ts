import { Platform, type ViewStyle } from 'react-native';

export const shadows: Record<'card' | 'floating', ViewStyle> = {
  card: Platform.select({
    ios: {
      shadowColor: '#2A1939',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.06,
      shadowRadius: 14,
    },
    android: {
      elevation: 1,
      shadowColor: '#2A1939',
    },
    default: {
      boxShadow: '0 5px 14px rgba(42, 25, 57, 0.06)',
    },
  }) as ViewStyle,
  floating: Platform.select({
    ios: {
      shadowColor: '#120C18',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.18,
      shadowRadius: 22,
    },
    android: {
      elevation: 5,
      shadowColor: '#120C18',
    },
    default: {
      boxShadow: '0 8px 22px rgba(18, 12, 24, 0.18)',
    },
  }) as ViewStyle,
};
