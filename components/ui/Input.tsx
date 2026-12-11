import React, { forwardRef } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import type { TextInputInstance } from 'react-native';
import { colors, spacing, borderRadius, typography } from '../../constants/theme';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
  required?: boolean;
  characterCount?: { current: number; max: number };
}

export const Input = forwardRef<TextInputInstance, InputProps>(
  ({ label, error, containerStyle, required, characterCount, style, ...rest }, ref) => {
    const hasError = Boolean(error);

    return (
      <View style={[styles.container, containerStyle]}>
        {label && (
          <View style={styles.labelRow}>
            <Text style={styles.label}>
              {label}
              {required && <Text style={styles.required}> *</Text>}
            </Text>
            {characterCount && (
              <Text
                style={[
                  styles.charCount,
                  characterCount.current > characterCount.max * 0.9 && styles.charCountWarning,
                ]}
              >
                {characterCount.current}/{characterCount.max}
              </Text>
            )}
          </View>
        )}
        <TextInput
          ref={ref}
          style={[styles.input, hasError && styles.inputError, style]}
          placeholderTextColor={colors.text.muted}
          {...rest}
        />
        {hasError && <Text style={styles.error}>{error}</Text>}
      </View>
    );
  },
);

Input.displayName = 'Input';

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    ...typography.label,
    color: colors.text.primary,
  },
  required: {
    color: colors.danger,
  },
  charCount: {
    ...typography.caption,
    color: colors.text.muted,
  },
  charCountWarning: {
    color: colors.danger,
  },
  input: {
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 4,
    ...typography.body,
    color: colors.text.primary,
    backgroundColor: colors.surface,
    minHeight: 48,
  },
  inputError: {
    borderColor: colors.danger,
  },
  error: {
    ...typography.caption,
    color: colors.danger,
  },
});
