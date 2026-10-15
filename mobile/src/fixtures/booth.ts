import type { Booth } from '@/types/booth';

import { themeFixtures } from './themes';
import { frameThemeFixtures } from './configuration';

export const boothFixture: Booth = {
  id: 'booth-besties-night',
  code: '7K2M9Q',
  name: 'Besties Night',
  theme: themeFixtures[0],
  frameTheme: frameThemeFixtures[0],
  maxParticipants: 4,
  connection: 'connected',
};
