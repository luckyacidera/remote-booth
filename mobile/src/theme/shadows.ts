import { Platform, type ViewStyle } from 'react-native';

export const shadows: Record<'card' | 'floating', ViewStyle> = {
  card: Platform.select({
    ios: {
      shadowColor: '#2A1939',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.08,
      shadowRadius: 20,
    },
    android: {
      elevation: 2,
      shadowColor: '#2A1939',
    },
    default: {
      boxShadow: '0 6px 20px rgba(42, 25, 57, 0.08)',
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

