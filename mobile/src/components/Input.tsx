import { forwardRef } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  type TextInputProps,
  type TextInput as NativeTextInput,
  View,
} from 'react-native';

import { colors, layout, radii, spacing, typography } from '@/theme';

interface InputProps extends TextInputProps {
  label: string;
  error?: string;
  helperText?: string;
}

export const Input = forwardRef<NativeTextInput, InputProps>(function Input(
  { label, error, helperText, style, ...props },
  ref,
) {
  const description = error ?? helperText;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        ref={ref}
        accessibilityLabel={label}
        accessibilityState={{ invalid: Boolean(error) }}
        placeholderTextColor={colors.textTertiary}
        selectionColor={colors.accent}
        style={[styles.input, error && styles.inputError, style]}
        {...props}
      />
      {description ? (
        <Text accessibilityLiveRegion={error ? 'polite' : 'none'} style={[styles.helper, error && styles.error]}>
          {description}
        </Text>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    gap: spacing[2],
  },
  label: {
    ...typography.secondaryBody,
    color: colors.textPrimary,
  },
  input: {
    ...typography.body,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radii.input,
    borderWidth: 1,
    color: colors.textPrimary,
    minHeight: layout.inputHeight,
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
  },
  inputError: {
    borderColor: colors.error,
  },
  helper: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  error: {
    color: colors.error,
  },
});

