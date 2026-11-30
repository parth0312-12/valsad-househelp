import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { BrandMark } from '../../src/components/common/BrandMark';
import { Button } from '../../src/components/ui/Button';
import { Screen } from '../../src/components/ui/Screen';
import { colors, fonts, radius, spacing, typography } from '../../src/theme';

const OTP_LENGTH = 4;

export default function OtpScreen() {
  const { phone } = useLocalSearchParams<{ phone: string }>();
  const [code, setCode] = useState(['', '', '', '']);
  const [seconds, setSeconds] = useState(30);
  const inputs = useRef<Array<{ focus: () => void } | null>>([]);

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  const value = code.join('');
  const ready = value.length === OTP_LENGTH;

  const onChangeDigit = (index: number, digit: string) => {
    const cleaned = digit.replace(/\D/g, '').slice(-1);
    const next = [...code];
    next[index] = cleaned;
    setCode(next);
    if (cleaned && index < OTP_LENGTH - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const onKeyPress = (index: number, key: string) => {
    if (key === 'Backspace' && !code[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <Screen
      footer={
        <Button
          label="Verify & continue"
          disabled={!ready}
          onPress={() => router.replace('/(customer)/home')}
        />
      }
    >
      <BrandMark />
      <Text style={styles.title}>Enter the code</Text>
      <Text style={styles.sub}>
        Sent to +91 {phone || '••••••••••'}. Use any 4 digits for this demo.
      </Text>

      <View style={styles.row}>
        {code.map((digit, i) => (
          <TextInput
            key={i}
            ref={(ref) => {
              inputs.current[i] = ref;
            }}
            value={digit}
            onChangeText={(t) => onChangeDigit(i, t)}
            onKeyPress={({ nativeEvent }) => onKeyPress(i, nativeEvent.key)}
            keyboardType="number-pad"
            maxLength={1}
            style={[styles.box, digit ? styles.boxFilled : null]}
            autoFocus={i === 0}
          />
        ))}
      </View>

      <Pressable
        disabled={seconds > 0}
        onPress={() => setSeconds(30)}
        style={styles.resend}
      >
        <Text style={[styles.resendText, seconds > 0 && styles.resendMuted]}>
          {seconds > 0 ? `Resend in ${seconds}s` : 'Resend code'}
        </Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: spacing.xxl,
    fontFamily: fonts.display,
    fontSize: 30,
    color: colors.ink,
    letterSpacing: -0.4,
  },
  sub: {
    ...typography.body,
    marginTop: spacing.sm,
    marginBottom: spacing.xxl,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  box: {
    flex: 1,
    height: 64,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surfaceElevated,
    textAlign: 'center',
    fontFamily: fonts.bodyBold,
    fontSize: 24,
    color: colors.ink,
  },
  boxFilled: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  resend: {
    marginTop: spacing.xl,
    alignSelf: 'flex-start',
  },
  resendText: {
    fontFamily: fonts.bodySemi,
    fontSize: 15,
    color: colors.primary,
  },
  resendMuted: {
    color: colors.muted,
  },
});
