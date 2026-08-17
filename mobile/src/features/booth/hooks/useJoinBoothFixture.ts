import { useState } from 'react';

const supportedCharacters = /[^ABCDEFGHJKMNPQRSTUVWXYZ23456789]/g;

export function normalizeBoothCode(value: string) {
  return value.toUpperCase().replace(supportedCharacters, '').slice(0, 6);
}

export function useJoinBoothFixture() {
  const [displayNameError, setDisplayNameError] = useState<string>();
  const [codeError, setCodeError] = useState<string>();

  const validate = (displayName: string, code: string) => {
    const nextNameError = displayName.trim() ? undefined : 'Enter the name your friends will see.';
    const nextCodeError = code.length === 6 ? undefined : 'Enter a six-character booth code.';

    setDisplayNameError(nextNameError);
    setCodeError(nextCodeError);

    return !nextNameError && !nextCodeError;
  };

  return { codeError, displayNameError, validate };
}

