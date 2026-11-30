import { StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../../src/components/ui/Screen';
import { colors, fonts, radius, spacing, typography } from '../../../src/theme';

const MOCK = [
  {
    id: '1',
    service: 'Sweep & Mop',
    status: 'Completed',
    when: 'Yesterday · 4:30 PM',
    amount: '₹249',
  },
  {
    id: '2',
    service: 'Bathroom Clean',
    status: 'Searching',
    when: 'Today · Instant',
    amount: '₹299',
  },
];

export default function BookingsScreen() {
  return (
    <Screen>
      <Text style={styles.title}>Your bookings</Text>
      <Text style={styles.sub}>Track every visit from request to done.</Text>

      <View style={styles.list}>
        {MOCK.map((b) => (
          <View key={b.id} style={styles.card}>
            <View style={styles.top}>
              <Text style={styles.name}>{b.service}</Text>
              <View
                style={[
                  styles.badge,
                  b.status === 'Searching' && styles.badgeLive,
                ]}
              >
                <Text
                  style={[
                    styles.badgeText,
                    b.status === 'Searching' && styles.badgeTextLive,
                  ]}
                >
                  {b.status}
                </Text>
              </View>
            </View>
            <Text style={styles.meta}>{b.when}</Text>
            <Text style={styles.amount}>{b.amount}</Text>
          </View>
        ))}
      </View>
    </Screen>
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
  list: {
    gap: spacing.md,
  },
  card: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  name: {
    fontFamily: fonts.bodySemi,
    fontSize: 17,
    color: colors.ink,
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.sm,
    backgroundColor: colors.mist,
  },
  badgeLive: {
    backgroundColor: colors.accentSoft,
  },
  badgeText: {
    fontFamily: fonts.bodySemi,
    fontSize: 11,
    color: colors.primaryDeep,
  },
  badgeTextLive: {
    color: colors.accent,
  },
  meta: {
    ...typography.caption,
  },
  amount: {
    marginTop: spacing.md,
    fontFamily: fonts.bodyBold,
    fontSize: 16,
    color: colors.ink,
  },
});
