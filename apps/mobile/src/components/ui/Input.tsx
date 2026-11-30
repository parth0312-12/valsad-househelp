import { ReactNode } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import { colors } from '../../theme/colors';
import { fonts, typography } from '../../theme/typography';
import { radius, spacing } from '../../theme/spacing';

type Props = TextInputProps & {
  label?: string;
  hint?: string;
  left?: ReactNode;
  error?: string;
};

export function Input({ label, hint, left, error, style, ...props }: Props) {
  return (
    <View style={styles.wrap}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={[styles.field, error ? styles.fieldError : null]}>
        {left ? <View style={styles.left}>{left}</View> : null}
        <TextInput
          placeholderTextColor={colors.muted}
          style={[styles.input, style]}
          {...props}
        />
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {!error && hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.sm,
  },
  label: {
    ...typography.label,
  },
  field: {
    minHeight: 56,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1.5,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  fieldError: {
    borderColor: colors.danger,
  },
  left: {
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    fontFamily: fonts.bodyMedium,
    fontSize: 17,
    color: colors.ink,
    paddingVertical: spacing.md,
  },
  hint: {
    ...typography.caption,
  },
  error: {
    ...typography.caption,
    color: colors.danger,
  },
});
