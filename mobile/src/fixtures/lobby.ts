import type { BoothParticipantCount, LobbyState } from '@/types/booth';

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

export function getLobbyFixture(id: LobbyState['id'], maxParticipants: BoothParticipantCount): LobbyState {
  const participants = participantFixtures
    .slice(0, maxParticipants)
    .map((participant, index, selectedParticipants) => ({
      ...participant,
      status: id === 'waiting' && index === selectedParticipants.length - 1 ? 'waiting' as const : 'ready' as const,
    }));

  return {
    id,
    booth: { ...boothFixture, maxParticipants },
    participants,
  };
}
