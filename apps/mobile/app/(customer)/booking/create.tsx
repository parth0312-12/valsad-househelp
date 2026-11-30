import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LocationPickerMap } from '../../../src/components/maps/LocationPickerMap';
import { Button } from '../../../src/components/ui/Button';
import { Input } from '../../../src/components/ui/Input';
import { Screen } from '../../../src/components/ui/Screen';
import { isInsideServiceArea, VALSAD_CENTER } from '../../../src/constants/map';
import { getService } from '../../../src/constants/services';
import { isServiceablePin } from '../../../src/constants/zones';
import { colors, fonts, radius, spacing, typography } from '../../../src/theme';

type Mode = 'instant' | 'scheduled';

export default function CreateBooking() {
  const { serviceId } = useLocalSearchParams<{ serviceId: string }>();
  const service = getService(String(serviceId));
  const [mode, setMode] = useState<Mode>('instant');
  const [address, setAddress] = useState('');
  const [pin, setPin] = useState('396001');
  const [point, setPoint] = useState(VALSAD_CENTER);

  const pinOk = isServiceablePin(pin);
  const mapOk = isInsideServiceArea(point);
  const canContinue = Boolean(
    service && address.trim().length > 6 && pinOk && mapOk,
  );

  return (
    <Screen
      footer={
        <Button
          label="Review booking"
          disabled={!canContinue}
          onPress={() =>
            router.push({
              pathname: '/(customer)/booking/confirm',
              params: {
                serviceId: String(serviceId),
                mode,
                address,
                pin,
                lat: String(point.latitude),
                lng: String(point.longitude),
              },
            })
          }
        />
      }
    >
      <Text style={styles.title}>Book {service?.name ?? 'service'}</Text>
      <Text style={styles.sub}>
        Move the map to your home in Valsad, then confirm the address.
      </Text>

      <Text style={styles.label}>Location on map</Text>
      <LocationPickerMap coordinate={point} onChange={setPoint} />

      <Text style={[styles.label, styles.spaced]}>When</Text>
      <View style={styles.modes}>
        {(['instant', 'scheduled'] as Mode[]).map((m) => (
          <Pressable
            key={m}
            onPress={() => setMode(m)}
            style={[styles.mode, mode === m && styles.modeActive]}
          >
            <Text style={[styles.modeText, mode === m && styles.modeTextActive]}>
              {m === 'instant' ? 'As soon as possible' : 'Schedule later'}
            </Text>
          </Pressable>
        ))}
      </View>

      <Input
        label="Address"
        placeholder="Flat / street / landmark"
        value={address}
        onChangeText={setAddress}
      />
      <Input
        label="PIN code"
        keyboardType="number-pad"
        maxLength={6}
        value={pin}
        onChangeText={setPin}
        error={pin && !pinOk ? 'Outside Valsad service area for now' : undefined}
        hint={pinOk ? 'Serviceable in Valsad' : undefined}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: fonts.display,
    fontSize: 28,
    color: colors.ink,
    marginBottom: spacing.sm,
  },
  sub: {
    ...typography.body,
    marginBottom: spacing.xl,
  },
  label: {
    ...typography.label,
    marginBottom: spacing.sm,
  },
  spaced: {
    marginTop: spacing.xl,
  },
  modes: {
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  mode: {
    padding: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surfaceElevated,
  },
  modeActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  modeText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
    color: colors.inkSoft,
  },
  modeTextActive: {
    color: colors.primaryDeep,
    fontFamily: fonts.bodySemi,
  },
});
