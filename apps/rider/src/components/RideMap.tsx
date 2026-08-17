import * as Location from "expo-location";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { Platform, StyleSheet, Text, View } from "react-native";
import MapView, { Marker, Polygon, PROVIDER_GOOGLE, type Region } from "react-native-maps";

import type { PilotCity } from "../constants/pilotCities";
import type { NearbyDriverPin } from "../hooks/useNearbyDriversMock";
import { theme } from "../theme";
import { clampRegionToServiceArea } from "../utils/mapBounds";

type Props = {
  city: PilotCity;
  drivers: NearbyDriverPin[];
};

function initialRegionForCity(city: PilotCity): Region {
  const latD = Math.min(0.2, city.maxLatitudeDelta * 0.55);
  const lngD = Math.min(
    0.2,
    (city.bounds.maxLongitude - city.bounds.minLongitude) * 0.55,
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

export function RideMap({ city, drivers }: Props) {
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

  if (Platform.OS === "web") {
    return (
      <View style={styles.fallback}>
        <Text style={styles.fallbackTitle}>{t("ride_map_web_title")}</Text>
        <Text style={styles.fallbackSub}>{t("ride_map_web_sub")}</Text>
      </View>
    );
  }

  const poly = serviceAreaPolygon(city);

  return (
    <View style={styles.wrap}>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        provider={PROVIDER_GOOGLE}
        region={region}
        onRegionChangeComplete={onRegionChangeComplete}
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
        {drivers.map((d) => (
          <Marker
            key={d.id}
            coordinate={{ latitude: d.latitude, longitude: d.longitude }}
            title={t("ride_driver_marker_title")}
            description={t("ride_driver_marker_sub")}
            pinColor="#22C55E"
            tracksViewChanges={false}
          />
        ))}
      </MapView>

      <View style={styles.legend} pointerEvents="none">
        <Text style={styles.legendIcon}>●</Text>
        <Text style={styles.legendText}>{t("ride_drivers_legend")}</Text>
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
    borderRadius: theme.radiusLg,
    overflow: "hidden",
    backgroundColor: theme.borderSubtle,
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
  legend: {
    position: "absolute",
    top: 10,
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
    color: "#22C55E",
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
  banner: {
    position: "absolute",
    bottom: 36,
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
