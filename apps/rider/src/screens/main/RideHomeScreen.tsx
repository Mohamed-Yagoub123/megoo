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

import { RideMap } from "../../components/RideMap";
import { filterDropoffSuggestions } from "../../constants/dropoffSuggestions";
import { DEFAULT_PILOT_CITY_ID, getPilotCityById } from "../../constants/pilotCities";
import { useNearbyDriversMock } from "../../hooks/useNearbyDriversMock";
import { usePickupAddress } from "../../hooks/usePickupAddress";
import { DEMO_RIDER_ID, requestDemoRide } from "../../lib/demoRideApi";
import type { HomeStackParamList } from "../../navigation/types";
import { theme } from "../../theme";

export function RideHomeScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  const [dropoff, setDropoff] = React.useState("");
  const [fare, setFare] = React.useState("450");
  const [submitting, setSubmitting] = React.useState(false);
  const [dropSuggestionsOpen, setDropSuggestionsOpen] = React.useState(false);
  const blurDropTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const pilotCity = React.useMemo(() => getPilotCityById(DEFAULT_PILOT_CITY_ID), []);
  const drivers = useNearbyDriversMock(pilotCity);
  const {
    pickupLabel,
    setPickupLabel,
    status: pickupStatus,
    refresh: refreshPickup,
  } = usePickupAddress(pilotCity);

  const dropSuggestions = React.useMemo(
    () => filterDropoffSuggestions(pilotCity.id, dropoff),
    [pilotCity.id, dropoff],
  );

  const showDropSuggestions =
    dropSuggestionsOpen && dropoff.trim().length >= 1 && dropSuggestions.length > 0;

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
        <Text style={styles.brandMini}>Megoo</Text>
        <Text style={styles.cityTitle}>{t("ride_city_title")}</Text>
        <Text style={styles.cityName}>{t(`city_${pilotCity.idKey}`)}</Text>
      </View>

      <View style={styles.mapOuter}>
        <RideMap city={pilotCity} drivers={drivers} />
      </View>

      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.sheetHandle} />
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{t("ride_where_to")}</Text>

          <Text style={styles.fieldLabel}>{t("ride_pickup")}</Text>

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
    backgroundColor: theme.primaryDeep,
  },
  cityBar: {
    paddingHorizontal: theme.space.md,
    paddingTop: 2,
    paddingBottom: 10,
  },
  brandMini: {
    color: theme.white,
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: 0.3,
    marginBottom: 10,
  },
  cityTitle: {
    color: theme.mutedSoft,
    fontSize: 11,
    fontWeight: "700",
    marginBottom: 4,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  cityName: {
    color: theme.white,
    fontSize: 15,
    fontWeight: "700",
  },
  mapOuter: {
    height: 280,
    marginHorizontal: theme.space.md,
    marginBottom: 0,
    borderRadius: theme.radiusLg,
    overflow: "hidden",
    ...theme.shadow.soft,
  },
  scrollArea: {
    flex: 1,
    marginTop: 12,
    backgroundColor: theme.surface,
    borderTopLeftRadius: theme.radiusXl,
    borderTopRightRadius: theme.radiusXl,
  },
  scrollContent: {
    paddingBottom: 36,
  },
  sheetHandle: {
    alignSelf: "center",
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.border,
    marginTop: 10,
    marginBottom: 4,
  },
  card: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 28,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: theme.text,
    marginBottom: 18,
    letterSpacing: -0.3,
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
    borderColor: theme.border,
    borderRadius: theme.radiusMd,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 16,
    color: theme.text,
    backgroundColor: theme.surfaceElevated,
    marginBottom: 4,
  },
  fieldPickup: {
    flex: 1,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: theme.radiusMd,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 16,
    color: theme.text,
    backgroundColor: theme.surfaceElevated,
    marginBottom: 4,
    minHeight: 48,
    textAlignVertical: "top",
  },
  fieldReadonly: {
    backgroundColor: theme.primarySoft,
    color: theme.text,
  },
  pickupRefresh: {
    justifyContent: "center",
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: theme.radiusMd,
    backgroundColor: theme.primarySoft,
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
    color: theme.warning,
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
    borderColor: theme.border,
    borderRadius: theme.radiusMd,
    backgroundColor: theme.surfaceElevated,
    marginBottom: 10,
    overflow: "hidden",
    maxHeight: 220,
    ...theme.shadow.soft,
  },
  suggestRow: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.borderSubtle,
  },
  suggestRowPressed: {
    backgroundColor: theme.primarySoft,
  },
  suggestRowText: {
    fontSize: 15,
    color: theme.text,
  },
  suggested: {
    marginTop: 14,
    marginBottom: 8,
    padding: 14,
    backgroundColor: theme.primarySoft,
    borderRadius: theme.radiusMd,
    borderWidth: 1,
    borderColor: "rgba(30, 58, 95, 0.12)",
  },
  suggestedLabel: {
    fontSize: 12,
    color: theme.textMuted,
    marginBottom: 4,
    fontWeight: "600",
  },
  suggestedValue: {
    fontSize: 18,
    fontWeight: "800",
    color: theme.primary,
  },
  cta: {
    marginTop: 18,
    backgroundColor: theme.primary,
    paddingVertical: 16,
    borderRadius: theme.radiusMd,
    alignItems: "center",
    ...theme.shadow.soft,
  },
  ctaText: {
    color: theme.white,
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  ctaDisabled: { opacity: 0.75 },
  pressed: { opacity: 0.92 },
});
