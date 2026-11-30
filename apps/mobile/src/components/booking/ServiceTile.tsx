import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Service } from '../../constants/services';
import { colors } from '../../theme/colors';
import { fonts, typography } from '../../theme/typography';
import { radius, spacing } from '../../theme/spacing';

type Props = {
  service: Service;
  onPress: () => void;
  featured?: boolean;
};

export function ServiceTile({ service, onPress, featured }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.tile,
        featured && styles.featured,
        { backgroundColor: service.tint },
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.iconWrap}>
        <Text style={styles.icon}>{service.icon}</Text>
      </View>
      <Text style={styles.name}>{service.name}</Text>
      <Text style={styles.tagline} numberOfLines={2}>
        {service.tagline}
      </Text>
      <View style={styles.meta}>
        <Text style={styles.price}>From ₹{service.priceFrom}</Text>
        <Text style={styles.time}>{service.durationMins} min</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    minHeight: 168,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: 'rgba(20,35,31,0.06)',
  },
  featured: {
    minHeight: 200,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.985 }],
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: radius.sm,
    backgroundColor: 'rgba(255,255,255,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  icon: {
    fontSize: 18,
    color: colors.ink,
  },
  name: {
    fontFamily: fonts.bodySemi,
    fontSize: 17,
    color: colors.ink,
    marginBottom: spacing.xs,
  },
  tagline: {
    ...typography.caption,
    color: colors.inkSoft,
    marginBottom: spacing.md,
    flex: 1,
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontFamily: fonts.bodyBold,
    fontSize: 14,
    color: colors.primaryDeep,
  },
  time: {
    ...typography.caption,
  },
});
