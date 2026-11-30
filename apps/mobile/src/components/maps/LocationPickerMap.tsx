import * as Location from 'expo-location';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import MapView, { Circle, Region } from 'react-native-maps';
import {
  isInsideServiceArea,
  VALSAD_CENTER,
  VALSAD_REGION,
  SERVICE_RADIUS_KM,
} from '../../constants/map';
import { colors, fonts, radius, spacing, typography } from '../../theme';

export type MapPoint = {
  latitude: number;
  longitude: number;
};

type Props = {
  coordinate: MapPoint;
  onChange: (point: MapPoint) => void;
  height?: number;
};

export function LocationPickerMap({
  coordinate,
  onChange,
  height = 280,
}: Props) {
  const mapRef = useRef<MapView>(null);
  const [ready, setReady] = useState(false);
  const [locating, setLocating] = useState(false);
  const inArea = isInsideServiceArea(coordinate);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 80);
    return () => clearTimeout(t);
  }, []);

  const onRegionChangeComplete = (region: Region) => {
    onChange({
      latitude: region.latitude,
      longitude: region.longitude,
    });
  };

  const useMyLocation = async () => {
    setLocating(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;
      const pos = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      const next = {
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
      };
      onChange(next);
      mapRef.current?.animateToRegion(
        {
          ...next,
          latitudeDelta: VALSAD_REGION.latitudeDelta,
          longitudeDelta: VALSAD_REGION.longitudeDelta,
        },
        450,
      );
    } finally {
      setLocating(false);
    }
  };

  return (
    <View style={styles.wrap}>
      <View style={[styles.mapShell, { height }]}>
        {ready ? (
          <MapView
            ref={mapRef}
            style={StyleSheet.absoluteFill}
            initialRegion={{
              ...VALSAD_CENTER,
              latitudeDelta: VALSAD_REGION.latitudeDelta,
              longitudeDelta: VALSAD_REGION.longitudeDelta,
            }}
            onRegionChangeComplete={onRegionChangeComplete}
            showsUserLocation
            showsMyLocationButton={false}
            showsCompass={false}
            rotateEnabled={false}
            pitchEnabled={false}
            loadingEnabled
          >
            <Circle
              center={VALSAD_CENTER}
              radius={SERVICE_RADIUS_KM * 1000}
              strokeColor="rgba(26, 95, 74, 0.55)"
              fillColor="rgba(26, 95, 74, 0.12)"
              strokeWidth={2}
            />
          </MapView>
        ) : (
          <View style={styles.loading}>
            <ActivityIndicator color={colors.primary} />
          </View>
        )}

        <View pointerEvents="none" style={styles.centerPin}>
          <View style={styles.pinHead} />
          <View style={styles.pinStem} />
        </View>
      </View>

      <View style={styles.footer}>
        <View style={{ flex: 1 }}>
          <Text style={styles.statusLabel}>Drop pin on your home</Text>
          <Text style={[styles.statusValue, !inArea && styles.statusBad]}>
            {inArea ? 'Inside Valsad service area' : 'Outside service area'}
          </Text>
        </View>
        <Pressable style={styles.locateBtn} onPress={useMyLocation}>
          {locating ? (
            <ActivityIndicator color={colors.primaryDeep} />
          ) : (
            <Text style={styles.locateText}>My location</Text>
          )}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderRadius: radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceElevated,
  },
  mapShell: {
    width: '100%',
    backgroundColor: colors.mist,
    overflow: 'hidden',
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerPin: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginLeft: -10,
    marginTop: -36,
    alignItems: 'center',
  },
  pinHead: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.accent,
    borderWidth: 3,
    borderColor: colors.white,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
      },
      android: { elevation: 3 },
    }),
  },
  pinStem: {
    width: 2,
    height: 14,
    backgroundColor: colors.accent,
    marginTop: -2,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  statusLabel: {
    ...typography.label,
  },
  statusValue: {
    marginTop: 2,
    fontFamily: fonts.bodySemi,
    fontSize: 13,
    color: colors.primaryDeep,
  },
  statusBad: {
    color: colors.danger,
  },
  locateBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.primarySoft,
    minWidth: 96,
    alignItems: 'center',
  },
  locateText: {
    fontFamily: fonts.bodySemi,
    fontSize: 13,
    color: colors.primaryDeep,
  },
});
