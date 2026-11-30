import { StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../../src/components/ui/Screen';
import { colors, fonts, radius, spacing, typography } from '../../../src/theme';

export default function ProEarnings() {
  return (
    <Screen>
      <Text style={styles.title}>Earnings</Text>
      <Text style={styles.sub}>This week in Valsad</Text>

      <View style={styles.hero}>
        <Text style={styles.heroLabel}>Total</Text>
        <Text style={styles.heroValue}>₹4,280</Text>
        <Text style={styles.heroMeta}>12 jobs completed</Text>
      </View>

      <View style={styles.row}>
        <Stat label="Today" value="₹640" />
        <Stat label="Tips" value="₹180" />
      </View>
    </Screen>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: fonts.display,
    fontSize: 30,
    color: colors.ink,
  },
  sub: {
    ...typography.body,
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },
  hero: {
    backgroundColor: colors.primaryDeep,
    borderRadius: radius.xl,
    padding: spacing.xl,
    marginBottom: spacing.lg,
  },
  heroLabel: {
    ...typography.label,
    color: 'rgba(255,255,255,0.7)',
  },
  heroValue: {
    marginTop: spacing.sm,
    fontFamily: fonts.displayBold,
    fontSize: 40,
    color: colors.white,
  },
  heroMeta: {
    marginTop: spacing.sm,
    fontFamily: fonts.body,
    fontSize: 14,
    color: 'rgba(255,255,255,0.75)',
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  stat: {
    flex: 1,
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statLabel: {
    ...typography.label,
  },
  statValue: {
    marginTop: spacing.sm,
    fontFamily: fonts.bodyBold,
    fontSize: 22,
    color: colors.ink,
  },
});
