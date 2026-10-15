export const colors = {
  background: '#FCF9F7',
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  surfaceSubtle: '#F6F1F5',
  textPrimary: '#151329',
  textSecondary: '#6D6676',
  textTertiary: '#918995',
  accent: '#6937DC',
  accentPressed: '#5628BC',
  accentSoft: '#F0E9FC',
  accentText: '#FFFFFF',
  accentPink: '#F1A5C6',
  accentBlue: '#3F63DE',
  border: '#E8E1E7',
  borderStrong: '#D5CCD8',
  success: '#2E8A45',
  successSoft: '#EAF6EC',
  warning: '#C57916',
  warningSoft: '#FFF2DE',
  error: '#C54859',
  errorSoft: '#FCEBED',
  cameraBackground: '#09080E',
  cameraSurface: '#17131D',
  cameraText: '#F8F5FA',
  cameraMuted: '#B8B0C0',
  cameraBorder: '#3A3341',
  overlay: 'rgba(9, 8, 14, 0.36)',
  overlayStrong: 'rgba(9, 8, 14, 0.78)',
  collageFrame: '#F8D7E3',
  collageFrameLight: '#FFF3F6',
  collageInk: '#34263B',
  transparent: 'transparent',
} as const;

export const avatarColors = {
  violet: { background: '#E8DDF9', foreground: '#4B258F' },
  coral: { background: '#F9DDD7', foreground: '#8F3B2F' },
  teal: { background: '#D9EEEA', foreground: '#245F57' },
  gold: { background: '#F6E8C9', foreground: '#765311' },
} as const;

export const themePreviewColors = {
  classic: { background: '#F3EAF8', foreground: '#6937DC', accent: '#F2A4A0' },
  monochrome: { background: '#E9E7EB', foreground: '#282531', accent: '#A39DA9' },
  vintage: { background: '#F1E2C8', foreground: '#7A4D2F', accent: '#C98B62' },
  film: { background: '#222027', foreground: '#F5D9A7', accent: '#C86C5E' },
} as const;

export const frameThemeColors = {
  classic: {
    accent: '#F1A5C6',
    frame: '#F8D7E3',
    ink: '#34263B',
    paper: '#FFF3F6',
  },
  spotify: {
    accent: '#1DB954',
    frame: '#1DB954',
    ink: '#F7FFF9',
    paper: '#191414',
  },
  instagram: {
    accent: '#C13584',
    frame: '#F77737',
    ink: '#4B2648',
    paper: '#FFF0F6',
  },
  scrapbook: {
    accent: '#E889A8',
    frame: '#F2C6A0',
    ink: '#5A3A46',
    paper: '#FFF8E9',
  },
  midnight: {
    accent: '#9A7BFF',
    frame: '#3E2A6B',
    ink: '#F7F1FF',
    paper: '#171222',
  },
} as const;
