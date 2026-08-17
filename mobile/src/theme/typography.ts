import type { TextStyle } from 'react-native';

type TypographyTokens = Record<
  | 'display'
  | 'title'
  | 'sectionTitle'
  | 'body'
  | 'bodyStrong'
  | 'secondaryBody'
  | 'caption'
  | 'button'
  | 'code'
  | 'countdown',
  TextStyle
>;

export const typography: TypographyTokens = {
  display: {
    fontSize: 34,
    lineHeight: 40,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  title: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '700',
    letterSpacing: -0.4,
  },
  sectionTitle: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  body: {
    fontSize: 16,
    lineHeight: 23,
    fontWeight: '400',
  },
  bodyStrong: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
  },
  secondaryBody: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
  },
  button: {
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '700',
  },
  code: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '800',
    letterSpacing: 2,
    fontVariant: ['tabular-nums'],
  },
  countdown: {
    fontSize: 108,
    lineHeight: 116,
    fontWeight: '800',
    letterSpacing: -3,
    fontVariant: ['tabular-nums'],
  },
};

