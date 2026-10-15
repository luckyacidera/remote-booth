import { useState } from 'react';

import type { BoothParticipantCount, FrameThemeId, ThemeId } from '@/types/booth';

interface CreateBoothFields {
  displayName: string;
  boothName: string;
  themeId: ThemeId;
  frameThemeId: FrameThemeId;
  maxParticipants: BoothParticipantCount;
}

interface CreateBoothErrors {
  displayName?: string;
  boothName?: string;
}

export function useCreateBoothFixture() {
  const [created, setCreated] = useState(false);
  const [errors, setErrors] = useState<CreateBoothErrors>({});

  const create = (fields: CreateBoothFields) => {
    const nextErrors: CreateBoothErrors = {};

    if (!fields.displayName.trim()) {
      nextErrors.displayName = 'Enter the name your friends will see.';
    }

    if (!fields.boothName.trim()) {
      nextErrors.boothName = 'Give this booth a name.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setCreated(true);
    }
  };

  return { created, create, errors };
}
