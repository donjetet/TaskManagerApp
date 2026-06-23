import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { colors, spacing, borderRadius, typography } from '../../constants/theme';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
  labelStyle?: TextStyle;
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  fullWidth = false,
  style,
  labelStyle,
}: ButtonProps) {
  const isDisabled = disabled || isLoading;

  const containerStyle = [
    styles.base,
    size === 'sm' ? styles.sizeSm : size === 'lg' ? styles.sizeLg : styles.sizeMd,
    variant === 'primary'
      ? styles.variantPrimary
      : variant === 'secondary'
        ? styles.variantSecondary
        : variant === 'danger'
          ? styles.variantDanger
          : styles.variantGhost,
    fullWidth && styles.fullWidth,
    isDisabled && styles.disabled,
    style,
  ];

  const textStyle = [
    styles.label,
    size === 'sm' ? styles.labelSizeSm : size === 'lg' ? styles.labelSizeLg : styles.labelSizeMd,
    variant === 'primary'
      ? styles.labelPrimary
      : variant === 'secondary'
        ? styles.labelSecondary
        : variant === 'danger'
          ? styles.labelDanger
          : styles.labelGhost,
    labelStyle,
  ];

  const loaderColor =
    variant === 'primary' || variant === 'danger' ? colors.text.inverse : colors.primary;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.75}
      style={containerStyle}
    >
      {isLoading ? (
        <ActivityIndicator size="small" color={loaderColor} />
      ) : (
        <Text style={textStyle}>{label}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.md,
  },
  fullWidth: { width: '100%' },
  disabled: { opacity: 0.5 },

  sizeSm: { paddingVertical: spacing.xs + 2, paddingHorizontal: spacing.sm + 4, minHeight: 36 },
  sizeMd: { paddingVertical: spacing.sm + 4, paddingHorizontal: spacing.md, minHeight: 48 },
  sizeLg: { paddingVertical: spacing.md, paddingHorizontal: spacing.lg, minHeight: 56 },

  variantPrimary: { backgroundColor: colors.primary },
  variantSecondary: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  variantDanger: { backgroundColor: colors.danger },
  variantGhost: { backgroundColor: 'transparent' },

  label: { ...typography.label },
  labelPrimary: { color: colors.text.inverse },
  labelSecondary: { color: colors.primary },
  labelDanger: { color: colors.text.inverse },
  labelGhost: { color: colors.text.secondary },

  labelSizeSm: { fontSize: 13 },
  labelSizeMd: { fontSize: 15 },
  labelSizeLg: { fontSize: 16 },
});
