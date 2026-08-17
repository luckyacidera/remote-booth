import type { ImageSource } from 'expo-image';

export type ThemeId = 'classic' | 'monochrome' | 'vintage' | 'film';
export type ParticipantStatus = 'ready' | 'waiting' | 'disconnected';
export type AvatarTone = 'violet' | 'coral' | 'teal' | 'gold';

export interface BoothTheme {
  id: ThemeId;
  name: 'Classic' | 'B&W' | 'Vintage' | 'Film';
}

export interface Participant {
  id: string;
  displayName: string;
  isHost: boolean;
  status: ParticipantStatus;
  avatarTone: AvatarTone;
  avatarSource?: ImageSource;
}

export interface Booth {
  id: string;
  code: string;
  name: string;
  theme: BoothTheme;
  connection: 'connected' | 'reconnecting' | 'offline';
}

export interface LobbyState {
  id: 'waiting' | 'ready';
  booth: Booth;
  participants: Participant[];
}

export interface CountdownSource {
  captureAtMs: number;
  nowMs: () => number;
}

