import * as Location from "expo-location";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import MapView, {
  Marker,
  Polygon,
  Polyline,
  PROVIDER_GOOGLE,
  type Region,
} from "react-native-maps";

import type { PilotCity } from "../constants/pilotCities";
import type { NearbyDriverPin } from "../hooks/useNearbyDriversMock";
import { theme } from "../theme";
import { clampLatLng, clampRegionToServiceArea } from "../utils/mapBounds";

export type MapPinMode = "pickup" | "dropoff";

export type MapLatLng = { latitude: number; longitude: number };

type Props = {
  city: PilotCity;
  drivers: NearbyDriverPin[];
  pickupCoord: MapLatLng | null;
  dropoffCoord: MapLatLng | null;
  pinMode: MapPinMode;
  onPinModeChange: (mode: MapPinMode) => void;
  onApplyPickup: (coord: MapLatLng) => void;
  onApplyDropoff: (coord: MapLatLng) => void;
};

function initialRegionForCity(city: PilotCity): Region {
  const latD = Math.min(0.07, city.maxLatitudeDelta * 0.45);
  const lngD = Math.min(
    0.07,
    (city.bounds.maxLongitude - city.bounds.minLongitude) * 0.45,
  );
  return clampRegionToServiceArea(
    {
      latitude: city.center.latitude,
      longitude: city.center.longitude,
      latitudeDelta: latD,
      longitudeDelta: lngD,
    },
    city.bounds,
  );
}

function serviceAreaPolygon(city: PilotCity) {
  const { minLatitude, maxLatitude, minLongitude, maxLongitude } = city.bounds;
  return [
    { latitude: minLatitude, longitude: minLongitude },
    { latitude: minLatitude, longitude: maxLongitude },
    { latitude: maxLatitude, longitude: maxLongitude },
    { latitude: maxLatitude, longitude: minLongitude },
  ];
}

export function RideMap({
  city,
  drivers,
  pickupCoord,
  dropoffCoord,
  pinMode,
  onPinModeChange,
  onApplyPickup,
  onApplyDropoff,
}: Props) {
  const { t } = useTranslation();
  const mapRef = React.useRef<MapView>(null);
  const [region, setRegion] = React.useState<Region>(() => initialRegionForCity(city));
  const [banner, setBanner] = React.useState<"none" | "permission" | "outside">("none");

  React.useEffect(() => {
    setRegion(initialRegionForCity(city));
    setBanner("none");
    mapRef.current?.animateToRegion(initialRegionForCity(city), 380);
  }, [city]);

  React.useEffect(() => {
    let cancelled = false;
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        if (!cancelled) setBanner("permission");
        return;
      }
      try {
        const pos = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
        if (cancelled) return;
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        const b = city.bounds;
        const inside =
          lat >= b.minLatitude &&
          lat <= b.maxLatitude &&
          lng >= b.minLongitude &&
          lng <= b.maxLongitude;
        if (!inside) {
          if (!cancelled) setBanner("outside");
          return;
        }
        const base = initialRegionForCity(city);
        const next = clampRegionToServiceArea(
          {
            latitude: lat,
            longitude: lng,
            latitudeDelta: base.latitudeDelta,
            longitudeDelta: base.longitudeDelta,
          },
          city.bounds,
        );
        next.latitudeDelta = Math.min(next.latitudeDelta, city.maxLatitudeDelta);
        setRegion(next);
        setBanner("none");
        mapRef.current?.animateToRegion(next, 500);
      } catch {
        if (!cancelled) setBanner("permission");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [city]);

  React.useEffect(() => {
    if (!pickupCoord || !dropoffCoord) return;
    const tMs = setTimeout(() => {
      mapRef.current?.fitToCoordinates([pickupCoord, dropoffCoord], {
        edgePadding: { top: 56, right: 44, bottom: 52, left: 44 },
        animated: true,
      });
    }, 280);
    return () => clearTimeout(tMs);
  }, [pickupCoord, dropoffCoord]);

  React.useEffect(() => {
    if (!pickupCoord || dropoffCoord) return;
    const base = initialRegionForCity(city);
    const next = clampRegionToServiceArea(
      {
        latitude: pickupCoord.latitude,
        longitude: pickupCoord.longitude,
        latitudeDelta: base.latitudeDelta,
        longitudeDelta: base.longitudeDelta,
      },
      city.bounds,
    );
    const tMs = setTimeout(() => {
      mapRef.current?.animateToRegion(next, 350);
    }, 200);
    return () => clearTimeout(tMs);
  }, [pickupCoord, dropoffCoord, city]);

  React.useEffect(() => {
    if (!dropoffCoord || pickupCoord) return;
    const base = initialRegionForCity(city);
    const next = clampRegionToServiceArea(
      {
        latitude: dropoffCoord.latitude,
        longitude: dropoffCoord.longitude,
        latitudeDelta: base.latitudeDelta,
        longitudeDelta: base.longitudeDelta,
      },
      city.bounds,
    );
    const tMs = setTimeout(() => {
      mapRef.current?.animateToRegion(next, 350);
    }, 200);
    return () => clearTimeout(tMs);
  }, [dropoffCoord, pickupCoord, city]);

  const onRegionChangeComplete = React.useCallback(
    (r: Region) => {
      let next = clampRegionToServiceArea(r, city.bounds);
      next = {
        ...next,
        latitudeDelta: Math.min(next.latitudeDelta, city.maxLatitudeDelta),
        longitudeDelta: Math.min(
          next.longitudeDelta,
          city.bounds.maxLongitude - city.bounds.minLongitude,
        ),
      };
      setRegion(next);
    },
    [city],
  );

  const clampPress = React.useCallback(
    (coord: MapLatLng): MapLatLng => clampLatLng(coord.latitude, coord.longitude, city.bounds),
    [city.bounds],
  );

  const onMapPress = React.useCallback(
    (e: { nativeEvent: { coordinate: MapLatLng } }) => {
      const c = clampPress(e.nativeEvent.coordinate);
      if (pinMode === "pickup") onApplyPickup(c);
      else onApplyDropoff(c);
    },
    [clampPress, pinMode, onApplyPickup, onApplyDropoff],
  );

  if (Platform.OS === "web") {
    return (
      <View style={styles.fallback}>
        <Text style={styles.fallbackTitle}>{t("ride_map_web_title")}</Text>
        <Text style={styles.fallbackSub}>{t("ride_map_web_sub")}</Text>
      </View>
    );
  }

  const poly = serviceAreaPolygon(city);
  const routeCoords =
    pickupCoord && dropoffCoord ? [pickupCoord, dropoffCoord] : [];

  return (
    <View style={styles.wrap}>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        provider={PROVIDER_GOOGLE}
        region={region}
        onRegionChangeComplete={onRegionChangeComplete}
        onPress={onMapPress}
        showsUserLocation
        showsMyLocationButton={Platform.OS === "android"}
        rotateEnabled
        pitchEnabled={false}
        maxZoomLevel={18}
        minZoomLevel={11}
      >
        <Polygon
          coordinates={poly}
          strokeColor={theme.primary}
          strokeWidth={2}
          fillColor="rgba(30, 58, 95, 0.06)"
        />
        {routeCoords.length === 2 ? (
          <Polyline
            coordinates={routeCoords}
            strokeColor={theme.primary}
            strokeWidth={3}
            lineDashPattern={[8, 6]}
          />
        ) : null}
        {drivers.map((d) => (
          <Marker
            key={d.id}
            coordinate={{ latitude: d.latitude, longitude: d.longitude }}
            title={t("ride_driver_marker_title")}
            description={t("ride_driver_marker_sub")}
            pinColor="#0EA5E9"
            tracksViewChanges={false}
          />
        ))}
        {pickupCoord ? (
          <Marker
            coordinate={pickupCoord}
            draggable
            onDragEnd={(e) => onApplyPickup(clampPress(e.nativeEvent.coordinate))}
            pinColor="#22C55E"
            title={t("ride_map_marker_pickup")}
          />
        ) : null}
        {dropoffCoord ? (
          <Marker
            coordinate={dropoffCoord}
            draggable
            onDragEnd={(e) => onApplyDropoff(clampPress(e.nativeEvent.coordinate))}
            pinColor="#EF4444"
            title={t("ride_map_marker_dropoff")}
          />
        ) : null}
      </MapView>

      <View style={styles.pinToolbar} pointerEvents="box-none">
        <Pressable
          accessibilityRole="button"
          onPress={() => onPinModeChange("pickup")}
          style={({ pressed }) => [
            styles.pinChip,
            pinMode === "pickup" ? styles.pinChipOn : styles.pinChipOff,
            pressed && styles.pinChipPressed,
          ]}
        >
          <Text style={[styles.pinChipText, pinMode === "pickup" && styles.pinChipTextOn]}>
            {t("ride_map_mode_pickup")}
          </Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => onPinModeChange("dropoff")}
          style={({ pressed }) => [
            styles.pinChip,
            pinMode === "dropoff" ? styles.pinChipOn : styles.pinChipOff,
            pressed && styles.pinChipPressed,
          ]}
        >
          <Text style={[styles.pinChipText, pinMode === "dropoff" && styles.pinChipTextOn]}>
            {t("ride_map_mode_dropoff")}
          </Text>
        </Pressable>
      </View>

      <View style={styles.legend} pointerEvents="none">
        <Text style={styles.legendIcon}>●</Text>
        <Text style={styles.legendText}>{t("ride_drivers_legend")}</Text>
      </View>

      <View style={styles.pinHint} pointerEvents="none">
        <Text style={styles.pinHintText}>{t("ride_map_pin_hint")}</Text>
      </View>

      {banner !== "none" ? (
        <View style={styles.banner} pointerEvents="none">
          <Text style={styles.bannerText}>
            {banner === "outside" ? t("ride_map_outside_city") : t("ride_map_location_denied")}
          </Text>
        </View>
      ) : null}

      <View style={styles.geoHint} pointerEvents="none">
        <Text style={styles.geoHintText}>{t("ride_geofence_hint")}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: "#E2E8F0",
  },
  fallback: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 16,
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  fallbackTitle: {
    color: theme.white,
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 6,
    textAlign: "center",
  },
  fallbackSub: {
    color: theme.muted,
    fontSize: 13,
    textAlign: "center",
    lineHeight: 18,
  },
  pinToolbar: {
    position: "absolute",
    top: 10,
    left: 10,
    right: 10,
    flexDirection: "row",
    justifyContent: "center",
  },
  pinChip: {
    marginHorizontal: 4,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
  },
  pinChipOff: {
    backgroundColor: "rgba(255,255,255,0.95)",
    borderColor: "#CBD5E1",
  },
  pinChipOn: {
    backgroundColor: theme.primary,
    borderColor: theme.primary,
  },
  pinChipPressed: { opacity: 0.9 },
  pinChipText: {
    fontSize: 13,
    fontWeight: "800",
    color: theme.text,
  },
  pinChipTextOn: {
    color: theme.white,
  },
  legend: {
    position: "absolute",
    top: 54,
    start: 10,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.95)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    maxWidth: "88%",
  },
  legendIcon: {
    color: "#0EA5E9",
    fontSize: 14,
    fontWeight: "900",
    marginEnd: 6,
  },
  legendText: {
    flex: 1,
    color: theme.text,
    fontSize: 12,
    fontWeight: "600",
  },
  pinHint: {
    position: "absolute",
    top: 96,
    left: 10,
    right: 10,
    backgroundColor: "rgba(255,255,255,0.94)",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  pinHintText: {
    color: theme.textMuted,
    fontSize: 11,
    textAlign: "center",
    lineHeight: 15,
    fontWeight: "600",
  },
  banner: {
    position: "absolute",
    bottom: 56,
    left: 8,
    right: 8,
    backgroundColor: "rgba(15, 23, 42, 0.82)",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  bannerText: {
    color: theme.white,
    fontSize: 12,
    textAlign: "center",
  },
  geoHint: {
    position: "absolute",
    bottom: 8,
    left: 8,
    right: 8,
    backgroundColor: "rgba(255,255,255,0.92)",
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  geoHintText: {
    color: theme.textMuted,
    fontSize: 11,
    textAlign: "center",
    lineHeight: 15,
  },
});
