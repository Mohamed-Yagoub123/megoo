import { useNavigation, useRoute } from "@react-navigation/native";
import type { RouteProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import MapView, { Marker, Polygon, Polyline, PROVIDER_GOOGLE, type Region } from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";

import { getPilotCityById } from "../../constants/pilotCities";
import type { DriverHomeStackParamList } from "../../navigation/types";
import { theme } from "../../theme";
import { clampRegionToServiceArea } from "../../utils/mapBounds";
import { formatKmForUi } from "../../utils/formatKmForUi";
import { cityLabelToPilotCityId, pickupDropCoordinates } from "../../utils/tripRoutePins";

function serviceAreaPolygon(city: ReturnType<typeof getPilotCityById>) {
  const { minLatitude, maxLatitude, minLongitude, maxLongitude } = city.bounds;
  return [
    { latitude: minLatitude, longitude: minLongitude },
    { latitude: minLatitude, longitude: maxLongitude },
    { latitude: maxLatitude, longitude: maxLongitude },
    { latitude: maxLatitude, longitude: minLongitude },
  ];
}

export function TripRouteMapScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<DriverHomeStackParamList>>();
  const route = useRoute<RouteProp<DriverHomeStackParamList, "TripRoute">>();
  const { tripId, pickupLabel, dropoffLabel, city, fareSdg, distanceKm, estimatedTripMinutes } =
    route.params;
  const showKmEta =
    typeof distanceKm === "number" &&
    Number.isFinite(distanceKm) &&
    typeof estimatedTripMinutes === "number" &&
    Number.isFinite(estimatedTripMinutes);

  const mapRef = React.useRef<MapView>(null);
  const pilotCity = React.useMemo(() => getPilotCityById(cityLabelToPilotCityId(city)), [city]);
  const { pickup, dropoff } = React.useMemo(
    () => pickupDropCoordinates(tripId, pilotCity),
    [tripId, pilotCity],
  );

  const initialRegion = React.useMemo((): Region => {
    const lat = (pickup.latitude + dropoff.latitude) / 2;
    const lng = (pickup.longitude + dropoff.longitude) / 2;
    const latD = Math.abs(pickup.latitude - dropoff.latitude) * 2.2 + 0.04;
    const lngD = Math.abs(pickup.longitude - dropoff.longitude) * 2.2 + 0.04;
    return clampRegionToServiceArea(
      {
        latitude: lat,
        longitude: lng,
        latitudeDelta: Math.min(latD, pilotCity.maxLatitudeDelta),
        longitudeDelta: lngD,
      },
      pilotCity.bounds,
    );
  }, [pickup, dropoff, pilotCity]);

  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: t("trip_map_title"),
    });
  }, [navigation, t]);

  React.useEffect(() => {
    const tMs = setTimeout(() => {
      mapRef.current?.fitToCoordinates([pickup, dropoff], {
        edgePadding: { top: 80, right: 50, bottom: 200, left: 50 },
        animated: true,
      });
    }, 400);
    return () => clearTimeout(tMs);
  }, [pickup, dropoff]);

  const onDone = () => {
    navigation.navigate("DriverHome");
  };

  if (Platform.OS === "web") {
    return (
      <SafeAreaView style={styles.safe} edges={["bottom"]}>
        <View style={styles.webFallback}>
          <Text style={styles.webTitle}>{t("driver_map_web_title")}</Text>
          <Text style={styles.webSub}>{t("driver_map_web_sub")}</Text>
          {showKmEta ? (
            <>
              <Text style={styles.sheetKmEta}>
                {t("driver_open_trip_km_min", {
                  km: formatKmForUi(distanceKm as number),
                  min: estimatedTripMinutes as number,
                })}
              </Text>
              <Text style={styles.sheetEtaNote}>{t("driver_open_trip_eta_note")}</Text>
            </>
          ) : null}
          <Pressable style={styles.doneBtn} onPress={onDone}>
            <Text style={styles.doneBtnText}>{t("trip_map_done")}</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const poly = serviceAreaPolygon(pilotCity);

  return (
    <SafeAreaView style={styles.safe} edges={["bottom"]}>
      <MapView
        ref={mapRef}
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        initialRegion={initialRegion}
        showsUserLocation
        showsMyLocationButton={Platform.OS === "android"}
      >
        <Polygon
          coordinates={poly}
          strokeColor={theme.primary}
          strokeWidth={2}
          fillColor="rgba(30, 58, 95, 0.06)"
        />
        <Polyline
          coordinates={[pickup, dropoff]}
          strokeColor={theme.primary}
          strokeWidth={4}
        />
        <Marker coordinate={pickup} title={t("trip_map_pickup")} description={pickupLabel} pinColor="#22C55E" />
        <Marker coordinate={dropoff} title={t("trip_map_dropoff")} description={dropoffLabel} pinColor="#EF4444" />
      </MapView>

      <View style={styles.sheet} pointerEvents="box-none">
        <Text style={styles.sheetTitle}>{t("trip_map_title")}</Text>
        <Text style={styles.sheetRow}>
          <Text style={styles.sheetLab}>{t("trip_map_pickup")}: </Text>
          {pickupLabel}
        </Text>
        <Text style={styles.sheetRow}>
          <Text style={styles.sheetLab}>{t("trip_map_dropoff")}: </Text>
          {dropoffLabel}
        </Text>
        <Text style={styles.fareRow}>
          {t("trip_map_fare")}: <Text style={styles.fareAmt}>{fareSdg} SDG</Text>
        </Text>
        {showKmEta ? (
          <>
            <Text style={styles.sheetKmEta}>
              {t("driver_open_trip_km_min", {
                km: formatKmForUi(distanceKm as number),
                min: estimatedTripMinutes as number,
              })}
            </Text>
            <Text style={styles.sheetEtaNote}>{t("driver_open_trip_eta_note")}</Text>
          </>
        ) : null}
        <Text style={styles.hint}>{t("trip_map_demo_hint")}</Text>
        <Pressable style={({ pressed }) => [styles.doneBtn, pressed && styles.doneBtnPressed]} onPress={onDone}>
          <Text style={styles.doneBtnText}>{t("trip_map_done")}</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: theme.surface,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  sheet: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 16,
    backgroundColor: theme.white,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },
  sheetTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: theme.text,
    marginBottom: 10,
  },
  sheetLab: {
    fontWeight: "700",
    color: theme.textMuted,
  },
  sheetRow: {
    fontSize: 14,
    color: theme.text,
    marginBottom: 6,
    lineHeight: 20,
  },
  fareRow: {
    fontSize: 15,
    marginTop: 8,
    marginBottom: 10,
    color: theme.text,
  },
  fareAmt: {
    fontWeight: "800",
    color: theme.primary,
  },
  sheetKmEta: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.text,
    marginBottom: 4,
  },
  sheetEtaNote: {
    fontSize: 12,
    color: theme.textMuted,
    lineHeight: 17,
    marginBottom: 10,
  },
  hint: {
    fontSize: 12,
    color: theme.textMuted,
    lineHeight: 17,
    marginBottom: 14,
  },
  doneBtn: {
    backgroundColor: theme.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  doneBtnPressed: { opacity: 0.92 },
  doneBtnText: {
    color: theme.white,
    fontSize: 16,
    fontWeight: "700",
  },
  webFallback: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },
  webTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 8,
    color: theme.text,
  },
  webSub: {
    fontSize: 14,
    color: theme.textMuted,
    marginBottom: 24,
    lineHeight: 20,
  },
});
