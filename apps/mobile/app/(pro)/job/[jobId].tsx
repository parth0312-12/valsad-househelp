import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from '../../../src/components/ui/Button';
import { Screen } from '../../../src/components/ui/Screen';
import { colors, fonts, radius, spacing, typography } from '../../../src/theme';

export default function JobDetail() {
  const { jobId } = useLocalSearchParams<{ jobId: string }>();

  return (
    <Screen
      footer={
        <View style={styles.actions}>
          <Button
            label="Decline"
            variant="ghost"
            style={styles.half}
            onPress={() => router.back()}
          />
          <Button
            label="Accept job"
            variant="accent"
            style={styles.half}
            onPress={() => router.replace('/(pro)/home')}
          />
        </View>
      }
    >
      <Text style={styles.kicker}>Job {jobId}</Text>
      <Text style={styles.title}>Sweep & Mop</Text>
      <Text style={styles.sub}>Instant · ~60 min · ₹249</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Customer area</Text>
        <Text style={styles.value}>Tithal Road, Valsad</Text>
        <Text style={styles.label}>Distance</Text>
        <Text style={styles.value}>2.1 km · ~8 min</Text>
        <Text style={styles.label}>Notes</Text>
        <Text style={styles.value}>2BHK · bring mop & disinfectant</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  kicker: {
    ...typography.label,
  },
  title: {
    marginTop: spacing.sm,
    fontFamily: fonts.display,
    fontSize: 32,
    color: colors.ink,
  },
  sub: {
    ...typography.body,
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },
  card: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  label: {
    ...typography.label,
    marginTop: spacing.md,
  },
  value: {
    fontFamily: fonts.bodySemi,
    fontSize: 16,
    color: colors.ink,
    marginTop: spacing.xs,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  half: {
    flex: 1,
  },
});
