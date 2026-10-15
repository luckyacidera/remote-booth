export const spacing = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
} as const;

export const layout = {
  screenHorizontal: spacing[5],
  screenHorizontalWide: spacing[6],
  maxFormWidth: 560,
  maxContentWidth: 680,
  minimumTouchTarget: 44,
  buttonHeight: 52,
  inputHeight: 52,
  compactHeaderHeight: 48,
} as const;
