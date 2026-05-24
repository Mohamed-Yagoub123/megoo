import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import * as React from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Alert,
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { RideMap, type MapPinMode } from "../../components/RideMap";
import { filterDropoffSuggestions } from "../../constants/dropoffSuggestions";
import {
  DEFAULT_PILOT_CITY_ID,
  getPilotCityById,
  PILOT_CITIES,
  type PilotCity,
} from "../../constants/pilotCities";
import { useNearbyDriversMock } from "../../hooks/useNearbyDriversMock";
import { usePickupAddress } from "../../hooks/usePickupAddress";
import { DEMO_RIDER_ID, requestDemoRide } from "../../lib/demoRideApi";
import type { HomeStackParamList } from "../../navigation/types";
import { theme } from "../../theme";
import { clampLatLng } from "../../utils/mapBounds";
import { reverseGeocodeLabel } from "../../utils/reverseGeocodeLabel";

export function RideHomeScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  const [dropoff, setDropoff] = React.useState("");
  const [fare, setFare] = React.useState("450");
  const [cityId, setCityId] = React.useState(DEFAULT_PILOT_CITY_ID);
  const [submitting, setSubmitting] = React.useState(false);
  const [dropSuggestionsOpen, setDropSuggestionsOpen] = React.useState(false);
  const blurDropTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const [pinMode, setPinMode] = React.useState<MapPinMode>("pickup");
  const [dropoffCoord, setDropoffCoord] = React.useState<{
    latitude: number;
    longitude: number;
  } | null>(null);

  const pilotCity = React.useMemo(() => getPilotCityById(cityId), [cityId]);
  const drivers = useNearbyDriversMock(pilotCity);
  const {
    pickupLabel,
    setPickupLabel,
    status: pickupStatus,
    pickupCoord,
    refresh: refreshPickup,
    applyPickupPin,
  } = usePickupAddress(pilotCity);

  const applyDropoffPin = React.useCallback(
    async (lat: number, lng: number) => {
      const c = clampLatLng(lat, lng, pilotCity.bounds);
      setDropoffCoord(c);
      const label = await reverseGeocodeLabel(c.latitude, c.longitude);
      setDropoff(label);
    },
    [pilotCity.bounds],
  );

  React.useEffect(() => {
    setDropoffCoord(null);
  }, [cityId]);

  const dropSuggestions = React.useMemo(
    () => filterDropoffSuggestions(pilotCity.id, dropoff),
    [pilotCity.id, dropoff],
  );

  const showDropSuggestions =
    dropSuggestionsOpen && dropoff.trim().length >= 1 && dropSuggestions.length > 0;

  const cityLabel = React.useCallback(
    (c: PilotCity) => t(`city_${c.idKey}`),
    [t],
  );

  const clearBlurTimer = React.useCallback(() => {
    if (blurDropTimer.current) {
      clearTimeout(blurDropTimer.current);
      blurDropTimer.current = null;
    }
  }, []);

  React.useEffect(() => () => clearBlurTimer(), [clearBlurTimer]);

  const submit = async () => {
    const p = pickupLabel.trim() || t("ride_placeholder_pickup");
    const d = dropoff.trim() || t("ride_placeholder_dropoff");
    const fRaw = fare.trim() || "0";
    const fareNum = Number.parseFloat(fRaw.replace(",", "."));
    setSubmitting(true);
    try {
      const trip = await requestDemoRide({
        riderId: DEMO_RIDER_ID,
        pickupLabel: p,
        dropoffLabel: d,
        cityKey: pilotCity.id,
        fareSdg: Number.isFinite(fareNum) ? fareNum : 0,
      });
      navigation.navigate("BidBoard", {
        pickup: p,
        dropoff: d,
        proposedFare: fRaw,
        tripId: trip.id,
      });
    } catch {
      Alert.alert(t("demo_ride_fail_title"), t("demo_ride_fail_body"));
    } finally {
      setSubmitting(false);
    }
  };

  const pickupEditable = pickupStatus === "manual" || pickupStatus === "outside";

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <StatusBar style="light" />

      <View style={styles.cityBar}>
        <Text style={styles.cityTitle}>{t("ride_city_title")}</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsRow}>
          {PILOT_CITIES.map((c) => {
            const selected = c.id === cityId;
            return (
              <Pressable
                key={c.id}
                accessibilityRole="button"
                onPress={() => setCityId(c.id)}
                style={({ pressed }) => [
                  styles.chip,
                  selected ? styles.chipOn : styles.chipOff,
                  pressed && styles.chipPressed,
                ]}
              >
                <Text style={[styles.chipText, selected && styles.chipTextOn]}>{cityLabel(c)}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <View style={styles.mapOuter}>
        <RideMap
          city={pilotCity}
          drivers={drivers}
          pickupCoord={pickupCoord}
          dropoffCoord={dropoffCoord}
          pinMode={pinMode}
          onPinModeChange={setPinMode}
          onApplyPickup={(coord) => void applyPickupPin(coord.latitude, coord.longitude)}
          onApplyDropoff={(coord) => void applyDropoffPin(coord.latitude, coord.longitude)}
        />
      </View>

      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled
      >
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{t("ride_where_to")}</Text>

          <Text style={styles.fieldLabel}>{t("ride_pickup")}</Text>
          <Text style={styles.pickupLiveHint}>{t("ride_pickup_live_hint")}</Text>

          {pickupStatus === "loading" ? (
            <View style={styles.pickupLoadingRow}>
              <ActivityIndicator color={theme.primary} />
              <Text style={styles.pickupLoadingText}>{t("ride_pickup_loading")}</Text>
            </View>
          ) : (
            <>
              <View style={styles.pickupRow}>
                <TextInput
                  value={pickupLabel}
                  onChangeText={setPickupLabel}
                  editable={pickupEditable}
                  placeholder={t("ride_pickup_ph")}
                  placeholderTextColor={theme.textMuted}
                  style={[styles.fieldPickup, pickupEditable ? undefined : styles.fieldReadonly]}
                  multiline
                />
                {(pickupStatus === "gps" || pickupStatus === "outside") && (
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => void refreshPickup()}
                    style={({ pressed }) => [styles.pickupRefresh, pressed && styles.pickupRefreshPressed]}
                  >
                    <Text style={styles.pickupRefreshText}>{t("ride_pickup_refresh")}</Text>
                  </Pressable>
                )}
              </View>
              {pickupStatus === "outside" ? (
                <Text style={styles.warningText}>{t("ride_pickup_outside_hint")}</Text>
              ) : null}
              {pickupStatus === "manual" ? (
                <Text style={styles.manualHint}>{t("ride_pickup_manual_hint")}</Text>
              ) : null}
            </>
          )}

          <Text style={[styles.fieldLabel, styles.dropLabel]}>{t("ride_dropoff")}</Text>
          <TextInput
            value={dropoff}
            onChangeText={(v) => {
              setDropoff(v);
              setDropoffCoord(null);
              setDropSuggestionsOpen(true);
            }}
            placeholder={t("ride_dropoff_ph")}
            placeholderTextColor={theme.textMuted}
            style={styles.field}
            onFocus={() => {
              clearBlurTimer();
              setDropSuggestionsOpen(true);
            }}
            onBlur={() => {
              blurDropTimer.current = setTimeout(() => setDropSuggestionsOpen(false), 220);
            }}
          />

          {showDropSuggestions ? (
            <View style={styles.suggestPanel}>
              {dropSuggestions.map((s) => (
                <Pressable
                  key={s}
                  accessibilityRole="button"
                  onPressIn={clearBlurTimer}
                  onPress={() => {
                    setDropoff(s);
                    setDropoffCoord(null);
                    setDropSuggestionsOpen(false);
                    Keyboard.dismiss();
                  }}
                  style={({ pressed }) => [styles.suggestRow, pressed && styles.suggestRowPressed]}
                >
                  <Text style={styles.suggestRowText}>{s}</Text>
                </Pressable>
              ))}
            </View>
          ) : null}

          <View style={styles.suggested}>
            <Text style={styles.suggestedLabel}>{t("ride_suggested")}</Text>
            <Text style={styles.suggestedValue}>450 – 520 SDG</Text>
          </View>

          <Text style={styles.fieldLabel}>{t("ride_your_fare")}</Text>
          <TextInput
            value={fare}
            onChangeText={setFare}
            keyboardType="decimal-pad"
            placeholder="450"
            placeholderTextColor={theme.textMuted}
            style={styles.field}
          />
          <Text style={styles.fareHint}>{t("ride_fare_hint")}</Text>

          <Pressable
            style={({ pressed }) => [
              styles.cta,
              (pressed || submitting || pickupStatus === "loading") && styles.pressed,
              (submitting || pickupStatus === "loading") && styles.ctaDisabled,
            ]}
            onPress={() => void submit()}
            disabled={submitting || pickupStatus === "loading"}
          >
            {submitting ? (
              <ActivityIndicator color={theme.white} />
            ) : (
              <Text style={styles.ctaText}>{t("ride_cta")}</Text>
            )}
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: theme.primary,
  },
  cityBar: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 8,
  },
  cityTitle: {
    color: theme.muted,
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  chipsRow: {
    flexDirection: "row",
    paddingRight: 8,
  },
  chip: {
    marginRight: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipOff: {
    borderColor: "rgba(255,255,255,0.45)",
    backgroundColor: "transparent",
  },
  chipOn: {
    borderColor: theme.white,
    backgroundColor: theme.white,
  },
  chipPressed: { opacity: 0.9 },
  chipText: {
    color: theme.white,
    fontSize: 14,
    fontWeight: "700",
  },
  chipTextOn: {
    color: theme.primary,
  },
  mapOuter: {
    height: 240,
    marginHorizontal: 16,
    marginBottom: 4,
  },
  scrollArea: {
    flex: 1,
    backgroundColor: theme.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  card: {
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 28,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: theme.text,
    marginBottom: 18,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: theme.textMuted,
    marginBottom: 6,
    marginTop: 4,
  },
  dropLabel: {
    marginTop: 14,
  },
  pickupLiveHint: {
    fontSize: 12,
    color: theme.textMuted,
    marginBottom: 8,
    lineHeight: 17,
  },
  pickupLoadingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 14,
    marginBottom: 4,
  },
  pickupLoadingText: {
    fontSize: 14,
    color: theme.textMuted,
  },
  pickupRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
  },
  field: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: theme.text,
    backgroundColor: theme.white,
    marginBottom: 4,
  },
  fieldPickup: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: theme.text,
    backgroundColor: theme.white,
    marginBottom: 4,
    minHeight: 48,
    textAlignVertical: "top",
  },
  fieldReadonly: {
    backgroundColor: "#F1F5F9",
    color: theme.text,
  },
  pickupRefresh: {
    justifyContent: "center",
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: "#E0E7EF",
    marginBottom: 4,
  },
  pickupRefreshPressed: { opacity: 0.88 },
  pickupRefreshText: {
    fontSize: 13,
    fontWeight: "700",
    color: theme.primary,
  },
  warningText: {
    fontSize: 12,
    color: "#B45309",
    lineHeight: 17,
    marginBottom: 6,
  },
  manualHint: {
    fontSize: 12,
    color: theme.textMuted,
    lineHeight: 17,
    marginBottom: 4,
  },
  suggestPanel: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    backgroundColor: theme.white,
    marginBottom: 10,
    overflow: "hidden",
    maxHeight: 220,
  },
  suggestRow: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E2E8F0",
  },
  suggestRowPressed: {
    backgroundColor: "#F8FAFC",
  },
  suggestRowText: {
    fontSize: 15,
    color: theme.text,
  },
  suggested: {
    marginTop: 12,
    marginBottom: 8,
    padding: 12,
    backgroundColor: "#E0E7EF",
    borderRadius: 10,
  },
  suggestedLabel: {
    fontSize: 12,
    color: theme.textMuted,
    marginBottom: 4,
  },
  suggestedValue: {
    fontSize: 16,
    fontWeight: "700",
    color: theme.primary,
  },
  fareHint: {
    fontSize: 12,
    color: theme.textMuted,
    marginTop: 6,
    marginBottom: 8,
  },
  cta: {
    marginTop: 16,
    backgroundColor: theme.primary,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  ctaText: {
    color: theme.white,
    fontSize: 16,
    fontWeight: "700",
  },
  ctaDisabled: { opacity: 0.75 },
  pressed: { opacity: 0.92 },
});
