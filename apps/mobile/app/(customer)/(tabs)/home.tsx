import { router } from 'expo-router';
import { useEffect, useRef } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ServiceTile } from '../../../src/components/booking/ServiceTile';
import { BrandMark } from '../../../src/components/common/BrandMark';
import { Screen } from '../../../src/components/ui/Screen';
import { SERVICES } from '../../../src/constants/services';
import { DEFAULT_CITY } from '../../../src/constants/zones';
import { colors, fonts, radius, spacing, typography } from '../../../src/theme';

export default function CustomerHome() {
  const insets = useSafeAreaInsets();
  const heroOpacity = useRef(new Animated.Value(0)).current;
  const listOpacity = useRef(new Animated.Value(0)).current;
  const listTranslate = useRef(new Animated.Value(16)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(heroOpacity, {
        toValue: 1,
        duration: 420,
        useNativeDriver: true,
      }),
      Animated.parallel([
        Animated.timing(listOpacity, {
          toValue: 1,
          duration: 380,
          useNativeDriver: true,
        }),
        Animated.timing(listTranslate, {
          toValue: 0,
          duration: 380,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [heroOpacity, listOpacity, listTranslate]);

  const featured = SERVICES[0];
  const rest = SERVICES.slice(1);

  return (
    <Screen
      padded={false}
      style={{ paddingTop: insets.top + spacing.sm }}
    >
      <View style={styles.header}>
        <BrandMark />
        <Pressable style={styles.locationChip}>
          <Text style={styles.locationText}>{DEFAULT_CITY}</Text>
        </Pressable>
      </View>

      <Animated.View style={[styles.heroBlock, { opacity: heroOpacity }]}>
        <Text style={styles.greeting}>Good day</Text>
        <Text style={styles.headline}>What needs{'\n'}a little Sahay?</Text>
        <Text style={styles.support}>
          Instant Pros nearby, or schedule for later — your home, your pace.
        </Text>
      </Animated.View>

      <Animated.View
        style={{
          opacity: listOpacity,
          transform: [{ translateY: listTranslate }],
        }}
      >
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Popular now</Text>
          <ServiceTile
            featured
            service={featured}
            onPress={() =>
              router.push(`/(customer)/services/${featured.id}`)
            }
          />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionRow}>
            <Text style={styles.sectionLabel}>All services</Text>
            <Pressable onPress={() => router.push('/(customer)/services')}>
              <Text style={styles.link}>See all</Text>
            </Pressable>
          </View>
          <View style={styles.grid}>
            {rest.map((service) => (
              <View key={service.id} style={styles.gridItem}>
                <ServiceTile
                  service={service}
                  onPress={() =>
                    router.push(`/(customer)/services/${service.id}`)
                  }
                />
              </View>
            ))}
          </View>
        </View>

        <View style={styles.promise}>
          <Text style={styles.promiseTitle}>Why Sahay</Text>
          <Text style={styles.promiseBody}>
            Verified Pros · Clear pricing · Live tracking · Valsad-first care
          </Text>
        </View>
      </Animated.View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  locationChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.border,
  },
  locationText: {
    fontFamily: fonts.bodySemi,
    fontSize: 13,
    color: colors.primaryDeep,
  },
  heroBlock: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xl,
  },
  greeting: {
    ...typography.label,
    marginBottom: spacing.sm,
  },
  headline: {
    fontFamily: fonts.displayBold,
    fontSize: 38,
    lineHeight: 44,
    letterSpacing: -0.8,
    color: colors.ink,
  },
  support: {
    ...typography.body,
    marginTop: spacing.md,
    maxWidth: 320,
  },
  section: {
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.xl,
    gap: spacing.md,
  },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionLabel: {
    ...typography.label,
  },
  link: {
    fontFamily: fonts.bodySemi,
    fontSize: 13,
    color: colors.primary,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  gridItem: {
    width: '47.5%',
    flexGrow: 1,
  },
  promise: {
    marginHorizontal: spacing.xl,
    marginBottom: spacing.xxl,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.primaryDeep,
  },
  promiseTitle: {
    fontFamily: fonts.display,
    fontSize: 20,
    color: colors.white,
    marginBottom: spacing.sm,
  },
  promiseBody: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 22,
    color: 'rgba(255,255,255,0.8)',
  },
});
