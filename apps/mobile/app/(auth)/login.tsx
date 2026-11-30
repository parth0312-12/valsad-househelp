import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BrandMark } from '../../src/components/common/BrandMark';
import { Button } from '../../src/components/ui/Button';
import { Input } from '../../src/components/ui/Input';
import { colors, fonts, radius, spacing, typography } from '../../src/theme';

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const [phone, setPhone] = useState('');
  const valid = /^[6-9]\d{9}$/.test(phone);

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={[colors.primaryDeep, colors.primary, '#2A7A62']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.hero, { paddingTop: insets.top + spacing.xl }]}
      >
        <BrandMark size="lg" light />
        <Text style={styles.heroTitle}>Home help,{'\n'}right when you need it.</Text>
        <Text style={styles.heroSub}>
          Trusted Pros across Valsad — booked in minutes, tracked live.
        </Text>
        <View style={styles.orb} />
        <View style={styles.orbSmall} />
      </LinearGradient>

      <View style={[styles.sheet, { paddingBottom: insets.bottom + spacing.xl }]}>
        <Text style={styles.sheetTitle}>Continue with phone</Text>
        <Text style={styles.sheetHint}>We’ll send a one-time code. No passwords.</Text>

        <Input
          label="Mobile number"
          left={<Text style={styles.prefix}>+91</Text>}
          keyboardType="number-pad"
          maxLength={10}
          value={phone}
          onChangeText={(t) => setPhone(t.replace(/\D/g, ''))}
          placeholder="98765 43210"
          hint="Serviceable in Valsad city"
        />

        <Button
          label="Send OTP"
          disabled={!valid}
          onPress={() =>
            router.push({ pathname: '/(auth)/otp', params: { phone } })
          }
          style={styles.cta}
        />

        <Button
          label="I’m a Pro — open partner mode"
          variant="ghost"
          onPress={() => router.replace('/(pro)/home')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  hero: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxxl,
    overflow: 'hidden',
  },
  heroTitle: {
    marginTop: spacing.xxl,
    fontFamily: fonts.displayBold,
    fontSize: 36,
    lineHeight: 42,
    letterSpacing: -0.8,
    color: colors.white,
  },
  heroSub: {
    marginTop: spacing.md,
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 24,
    color: 'rgba(255,255,255,0.82)',
    maxWidth: 320,
  },
  orb: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,255,255,0.08)',
    right: -40,
    top: 40,
  },
  orbSmall: {
    position: 'absolute',
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(217,119,6,0.25)',
    right: 50,
    bottom: 30,
  },
  sheet: {
    marginTop: -spacing.xl,
    flex: 1,
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
    gap: spacing.lg,
  },
  sheetTitle: {
    ...typography.heading,
  },
  sheetHint: {
    ...typography.caption,
    marginTop: -spacing.sm,
  },
  prefix: {
    fontFamily: fonts.bodySemi,
    fontSize: 17,
    color: colors.ink,
  },
  cta: {
    marginTop: spacing.sm,
  },
});
