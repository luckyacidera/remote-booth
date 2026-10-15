import type {
  BoothCapacityOption,
  BoothParticipantCount,
  CaptureRound,
  FrameTheme,
  FrameThemeId,
} from '@/types/booth';

export const boothCapacityFixtures: BoothCapacityOption[] = [
  { participantCount: 2, captureRounds: 2 },
  { participantCount: 3, captureRounds: 1 },
  { participantCount: 4, captureRounds: 1 },
];

export const frameThemeFixtures: FrameTheme[] = [
  { id: 'classic', name: 'Classic' },
  { id: 'spotify', name: 'Spotify' },
  { id: 'instagram', name: 'Instagram' },
  { id: 'scrapbook', name: 'Scrapbook' },
  { id: 'midnight', name: 'Midnight' },
];

export function captureRoundsForParticipants(participantCount: BoothParticipantCount): CaptureRound {
  return participantCount === 2 ? 2 : 1;
}

export function parseBoothParticipantCount(value: string | string[] | undefined): BoothParticipantCount {
  const count = Number(value);
  return count === 2 || count === 3 ? count : 4;
}

export function parseCaptureRound(value: string | string[] | undefined): CaptureRound {
  return Number(value) === 2 ? 2 : 1;
}

export function parseFrameThemeId(value: string | string[] | undefined): FrameThemeId {
  return frameThemeFixtures.some((theme) => theme.id === value) ? value as FrameThemeId : 'classic';
}
