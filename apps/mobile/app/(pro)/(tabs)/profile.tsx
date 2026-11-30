import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from '../../../src/components/ui/Button';
import { Screen } from '../../../src/components/ui/Screen';
import { colors, fonts, radius, spacing, typography } from '../../../src/theme';

export default function ProProfile() {
  return (
    <Screen>
      <Text style={styles.title}>Pro profile</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>Demo Partner</Text>
        <Text style={styles.label}>Skills</Text>
        <Text style={styles.value}>Mopping · Bathroom · Kitchen</Text>
        <Text style={styles.label}>Rating</Text>
        <Text style={styles.value}>4.9 · 86 jobs</Text>
      </View>
      <Button
        label="Customer mode"
        variant="secondary"
        onPress={() => router.replace('/(customer)/home')}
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
    marginTop: spacing.xs,
  },
  gap: {
    marginBottom: spacing.md,
  },
});
