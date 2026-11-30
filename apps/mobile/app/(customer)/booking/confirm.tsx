import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from '../../../src/components/ui/Button';
import { Screen } from '../../../src/components/ui/Screen';
import { getService } from '../../../src/constants/services';
import { colors, fonts, radius, spacing, typography } from '../../../src/theme';

export default function ConfirmBooking() {
  const params = useLocalSearchParams<{
    serviceId: string;
    mode: string;
    address: string;
    pin: string;
    lat?: string;
    lng?: string;
  }>();
  const service = getService(String(params.serviceId));
  const coords =
    params.lat && params.lng
      ? `${Number(params.lat).toFixed(4)}, ${Number(params.lng).toFixed(4)}`
      : '—';

  return (
    <Screen
      footer={
        <Button
          label="Confirm · pay later (COD)"
          variant="accent"
          onPress={() => router.replace('/(customer)/bookings')}
        />
      }
    >
      <Text style={styles.title}>Almost there</Text>
      <Text style={styles.sub}>Double-check details before we find a Pro.</Text>

      <View style={styles.card}>
        <Row label="Service" value={service?.name ?? '—'} />
        <Row
          label="Timing"
          value={params.mode === 'scheduled' ? 'Scheduled' : 'Instant'}
        />
        <Row label="Address" value={String(params.address)} />
        <Row label="PIN" value={String(params.pin)} />
        <Row label="Map pin" value={coords} />
        <Row label="Estimate" value={`₹${service?.priceFrom ?? '—'}`} last />
      </View>

      <Text style={styles.note}>
        After confirm you’ll move to searching → assigned. Real matching comes in
        Step 4.
      </Text>
    </Screen>
  );
}

function Row({
  label,
  value,
  last,
}: {
  label: string;
  value: string;
  last?: boolean;
}) {
  return (
    <View style={[styles.row, last && styles.rowLast]}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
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
  card: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  row: {
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    gap: spacing.xs,
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  rowLabel: {
    ...typography.label,
  },
  rowValue: {
    fontFamily: fonts.bodySemi,
    fontSize: 16,
    color: colors.ink,
  },
  note: {
    ...typography.caption,
    marginTop: spacing.xl,
  },
});
