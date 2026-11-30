import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { ServiceTile } from '../../../src/components/booking/ServiceTile';
import { Screen } from '../../../src/components/ui/Screen';
import { SERVICES } from '../../../src/constants/services';
import { fonts, spacing } from '../../../src/theme';

export default function ServicesIndex() {
  return (
    <Screen>
      <Text style={styles.title}>Services</Text>
      <Text style={styles.sub}>Fixed prices. Pros you can trust in Valsad.</Text>
      <View style={styles.list}>
        {SERVICES.map((service) => (
          <ServiceTile
            key={service.id}
            service={service}
            onPress={() => router.push(`/(customer)/services/${service.id}`)}
          />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: fonts.display,
    fontSize: 30,
    letterSpacing: -0.4,
    marginBottom: spacing.sm,
  },
  sub: {
    fontFamily: fonts.body,
    fontSize: 15,
    marginBottom: spacing.xl,
    opacity: 0.75,
  },
  list: {
    gap: spacing.md,
  },
});
