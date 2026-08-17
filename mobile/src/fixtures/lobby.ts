import type { LobbyState } from '@/types/booth';

import { boothFixture } from './booth';
import { participantFixtures } from './participants';

export const lobbyFixtures: Record<LobbyState['id'], LobbyState> = {
  waiting: {
    id: 'waiting',
    booth: boothFixture,
    participants: participantFixtures,
  },
  ready: {
    id: 'ready',
    booth: boothFixture,
    participants: participantFixtures.map((participant) => ({
      ...participant,
      status: 'ready',
    })),
  },
};

