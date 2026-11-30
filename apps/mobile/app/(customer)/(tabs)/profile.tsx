import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { BrandMark } from '../../../src/components/common/BrandMark';
import { Button } from '../../../src/components/ui/Button';
import { Screen } from '../../../src/components/ui/Screen';
import { colors, fonts, radius, spacing, typography } from '../../../src/theme';

export default function ProfileScreen() {
  return (
    <Screen>
      <BrandMark />
      <Text style={styles.title}>Your profile</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>Parth</Text>
        <Text style={styles.label}>Phone</Text>
        <Text style={styles.value}>+91 ••••• •••10</Text>
        <Text style={styles.label}>City</Text>
        <Text style={styles.value}>Valsad</Text>
      </View>

      <Button
        label="Switch to Pro mode"
        variant="secondary"
        onPress={() => router.replace('/(pro)/home')}
        style={styles.gap}
      />
      <Button
        label="Sign out"
        variant="ghost"
        onPress={() => router.replace('/(auth)/login')}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: spacing.xl,
    fontFamily: fonts.display,
    fontSize: 30,
    color: colors.ink,
    marginBottom: spacing.xl,
  },
  card: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.xs,
    marginBottom: spacing.xl,
  },
  label: {
    ...typography.label,
    marginTop: spacing.sm,
  },
  value: {
    fontFamily: fonts.bodySemi,
    fontSize: 16,
    color: colors.ink,
  },
  gap: {
    marginBottom: spacing.md,
  },
});
