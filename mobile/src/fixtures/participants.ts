import type { Participant } from '@/types/booth';

export const participantFixtures: Participant[] = [
  {
    id: 'participant-lucky',
    displayName: 'Lucky',
    isHost: true,
    status: 'ready',
    avatarTone: 'violet',
    portraitIndex: 0,
  },
  {
    id: 'participant-ana',
    displayName: 'Ana',
    isHost: false,
    status: 'ready',
    avatarTone: 'coral',
    portraitIndex: 2,
  },
  {
    id: 'participant-james',
    displayName: 'James',
    isHost: false,
    status: 'ready',
    avatarTone: 'teal',
    portraitIndex: 3,
  },
  {
    id: 'participant-mark',
    displayName: 'Mark',
    isHost: false,
    status: 'waiting',
    avatarTone: 'gold',
    portraitIndex: 1,
  },
];
