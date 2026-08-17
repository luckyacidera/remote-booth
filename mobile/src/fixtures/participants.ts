import type { Participant } from '@/types/booth';

export const participantFixtures: Participant[] = [
  {
    id: 'participant-lucky',
    displayName: 'Lucky',
    isHost: true,
    status: 'ready',
    avatarTone: 'violet',
  },
  {
    id: 'participant-ana',
    displayName: 'Ana',
    isHost: false,
    status: 'ready',
    avatarTone: 'coral',
  },
  {
    id: 'participant-james',
    displayName: 'James',
    isHost: false,
    status: 'waiting',
    avatarTone: 'teal',
  },
];

