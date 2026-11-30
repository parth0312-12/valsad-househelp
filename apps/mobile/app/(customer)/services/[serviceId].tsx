import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from '../../../src/components/ui/Button';
import { Screen } from '../../../src/components/ui/Screen';
import { getService } from '../../../src/constants/services';
import { colors, fonts, radius, spacing, typography } from '../../../src/theme';

export default function ServiceDetail() {
  const { serviceId } = useLocalSearchParams<{ serviceId: string }>();
  const service = getService(String(serviceId));

  if (!service) {
    return (
      <Screen>
        <Text style={styles.title}>Service not found</Text>
        <Button label="Go home" onPress={() => router.replace('/(customer)/home')} />
      </Screen>
    );
  }

  return (
    <Screen
      footer={
        <Button
          label="Book this service"
          onPress={() =>
            router.push({
              pathname: '/(customer)/booking/create',
              params: { serviceId: service.id },
            })
          }
        />
      }
    >
      <View style={[styles.hero, { backgroundColor: service.tint }]}>
        <Text style={styles.icon}>{service.icon}</Text>
        <Text style={styles.name}>{service.name}</Text>
        <Text style={styles.tagline}>{service.tagline}</Text>
      </View>

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>From</Text>
          <Text style={styles.statValue}>₹{service.priceFrom}</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Duration</Text>
          <Text style={styles.statValue}>{service.durationMins} min</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Area</Text>
          <Text style={styles.statValue}>Valsad</Text>
        </View>
      </View>

      <Text style={styles.section}>What’s included</Text>
      <Text style={styles.body}>
        A verified Sahay Pro arrives with the essentials, follows a clear checklist,
        and updates you from assigned → en route → in progress → done.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    borderRadius: radius.xl,
    padding: spacing.xl,
    marginBottom: spacing.xl,
    minHeight: 180,
    justifyContent: 'flex-end',
  },
  icon: {
    fontSize: 28,
    marginBottom: spacing.md,
  },
  name: {
    fontFamily: fonts.display,
    fontSize: 28,
    color: colors.ink,
  },
  tagline: {
    ...typography.body,
    marginTop: spacing.sm,
  },
  stats: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  stat: {
    flex: 1,
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statLabel: {
    ...typography.label,
    marginBottom: spacing.xs,
  },
  statValue: {
    fontFamily: fonts.bodyBold,
    fontSize: 16,
    color: colors.ink,
  },
  section: {
    ...typography.heading,
    marginBottom: spacing.sm,
  },
  body: {
    ...typography.body,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 24,
    marginBottom: spacing.lg,
  },
});
