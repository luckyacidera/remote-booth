import type { ImageSource } from 'expo-image';

export type ThemeId = 'classic' | 'monochrome' | 'vintage' | 'film';
export type FrameThemeId = 'classic' | 'spotify' | 'instagram' | 'scrapbook' | 'midnight';
export type BoothParticipantCount = 2 | 3 | 4;
export type GalleryParticipantCount = 1 | BoothParticipantCount;
export type CaptureRound = 1 | 2;
export type ParticipantStatus = 'ready' | 'waiting' | 'disconnected';
export type AvatarTone = 'violet' | 'coral' | 'teal' | 'gold';
export type PortraitIndex = 0 | 1 | 2 | 3;
export type PhotoReviewState = 'review' | 'uploading' | 'uploaded' | 'failed';
export type PhotoReceiptStatus = 'reviewing' | 'uploading' | 'uploaded' | 'failed';
export type CollageLayout = 'strip' | 'grid';

export interface BoothTheme {
  id: ThemeId;
  name: 'Classic' | 'B&W' | 'Vintage' | 'Film';
}

export interface FrameTheme {
  id: FrameThemeId;
  name: 'Classic' | 'Spotify' | 'Instagram' | 'Scrapbook' | 'Midnight';
}

export interface BoothCapacityOption {
  participantCount: BoothParticipantCount;
  captureRounds: CaptureRound;
}

export interface Participant {
  id: string;
  displayName: string;
  isHost: boolean;
  status: ParticipantStatus;
  avatarTone: AvatarTone;
  avatarSource?: ImageSource;
  portraitIndex: PortraitIndex;
}

export interface Booth {
  id: string;
  code: string;
  name: string;
  theme: BoothTheme;
  frameTheme: FrameTheme;
  maxParticipants: BoothParticipantCount;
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

export interface PhotoReviewFixture {
  state: PhotoReviewState;
  label: string;
  progress?: number;
}

export interface PhotoReceiptFixture {
  participant: Participant;
  status: PhotoReceiptStatus;
}

export interface GalleryBoothFixture {
  id: string;
  name: string;
  date: string;
  participantCount: GalleryParticipantCount;
  layout: CollageLayout;
  frameThemeId: FrameThemeId;
}
