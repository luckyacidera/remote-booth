import type { BoothParticipantCount, PhotoReceiptFixture, PhotoReviewFixture } from '@/types/booth';

import { participantFixtures } from './participants';

export const photoReviewFixtures: Record<PhotoReviewFixture['state'], PhotoReviewFixture> = {
  review: { state: 'review', label: 'Ready to use this photo?' },
  uploading: { state: 'uploading', label: 'Uploading photo...', progress: 67 },
  uploaded: { state: 'uploaded', label: 'Photo uploaded', progress: 100 },
  failed: { state: 'failed', label: 'Upload failed' },
};

export const waitingForPhotosFixture: PhotoReceiptFixture[] = participantFixtures.map((participant) => ({
  participant,
  status: participant.id === 'participant-james' ? 'uploading' : 'uploaded',
}));

export function getWaitingForPhotosFixture(participantCount: BoothParticipantCount): PhotoReceiptFixture[] {
  return participantFixtures.slice(0, participantCount).map((participant, index) => ({
    participant,
    status: index === participantCount - 1 ? 'uploading' : 'uploaded',
  }));
}
