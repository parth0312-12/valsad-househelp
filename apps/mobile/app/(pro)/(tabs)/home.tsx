import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { BrandMark } from '../../../src/components/common/BrandMark';
import { Button } from '../../../src/components/ui/Button';
import { Screen } from '../../../src/components/ui/Screen';
import { colors, fonts, radius, spacing, typography } from '../../../src/theme';

export default function ProHome() {
  const [online, setOnline] = useState(true);

  return (
    <Screen>
      <BrandMark />
      <Text style={styles.title}>Partner mode</Text>
      <Text style={styles.sub}>Go online to receive jobs around Valsad.</Text>

      <View style={styles.toggleCard}>
        <View>
          <Text style={styles.toggleLabel}>Availability</Text>
          <Text style={styles.toggleValue}>
            {online ? 'Online · receiving requests' : 'Offline'}
          </Text>
        </View>
        <Switch
          value={online}
          onValueChange={setOnline}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor={colors.white}
        />
      </View>

      {online ? (
        <Pressable
          style={styles.job}
          onPress={() => router.push('/(pro)/job/demo-1')}
        >
          <Text style={styles.jobBadge}>New request</Text>
          <Text style={styles.jobTitle}>Sweep & Mop · Instant</Text>
          <Text style={styles.jobMeta}>Tithal Road · ~2.1 km · ₹249</Text>
          <Text style={styles.jobHint}>Tap to review & accept</Text>
        </Pressable>
      ) : (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>
            You’re offline. Flip the switch when you’re ready for work.
          </Text>
        </View>
      )}

      <Button
        label="Back to customer app"
        variant="ghost"
        onPress={() => router.replace('/(customer)/home')}
        style={styles.switchBtn}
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
  },
  sub: {
    ...typography.body,
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },
  toggleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.xl,
  },
  toggleLabel: {
    ...typography.label,
  },
  toggleValue: {
    fontFamily: fonts.bodySemi,
    fontSize: 15,
    color: colors.ink,
    marginTop: spacing.xs,
  },
  job: {
    backgroundColor: colors.accentSoft,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1.5,
    borderColor: 'rgba(217,119,6,0.35)',
  },
  jobBadge: {
    ...typography.label,
    color: colors.accent,
    marginBottom: spacing.sm,
  },
  jobTitle: {
    fontFamily: fonts.bodyBold,
    fontSize: 18,
    color: colors.ink,
  },
  jobMeta: {
    ...typography.body,
    marginTop: spacing.sm,
  },
  jobHint: {
    ...typography.caption,
    marginTop: spacing.md,
    color: colors.accent,
  },
  empty: {
    padding: spacing.xl,
    borderRadius: radius.lg,
    backgroundColor: colors.primarySoft,
  },
  emptyText: {
    ...typography.body,
  },
  switchBtn: {
    marginTop: spacing.xxl,
  },
});
