import * as React from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { DriverMap } from "../../components/DriverMap";
import {
  DEFAULT_PILOT_CITY_ID,
  getPilotCityById,
} from "../../constants/pilotCities";
import { useMockOpenRequests } from "../../hooks/useMockOpenRequests";
import {
  acceptDemoRide,
  DEMO_DRIVER_ID,
  fetchDemoTrip,
  fetchOpenDemoRides,
  submitDriverFareOpinion,
  type DemoOpenTripRow,
} from "../../lib/demoRideApi";
import type { DriverHomeStackParamList } from "../../navigation/types";
import { theme } from "../../theme";

function formatKmForUi(km: number): string {
  const rounded = Math.round(km * 10) / 10;
  return rounded.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  });
}

const DRIVER_PRICE_OPINION_KEYS = [
  { key: "ask_more_small", labelKey: "driver_demo_price_opinion_small" },
  { key: "ask_more_mid", labelKey: "driver_demo_price_opinion_mid" },
  { key: "ask_more_large", labelKey: "driver_demo_price_opinion_large" },
] as const;

export function DriverHomeScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<DriverHomeStackParamList>>();
  const [online, setOnline] = React.useState(false);
  const [openTrips, setOpenTrips] = React.useState<DemoOpenTripRow[]>([]);
  const [openTripsPollFailed, setOpenTripsPollFailed] = React.useState(false);
  const [acceptingId, setAcceptingId] = React.useState<string | null>(null);
  const [opinionBusyKey, setOpinionBusyKey] = React.useState<string | null>(null);

  const pilotCity = React.useMemo(() => getPilotCityById(DEFAULT_PILOT_CITY_ID), []);
  const requests = useMockOpenRequests(pilotCity, 4);

  const visibleOpen = openTrips;

  React.useEffect(() => {
    if (!online) {
      setOpenTrips([]);
      setOpenTripsPollFailed(false);
      return;
    }
    let cancelled = false;
    const tick = async () => {
      try {
        const rows = await fetchOpenDemoRides();
        if (!cancelled) {
          setOpenTrips(rows);
          setOpenTripsPollFailed(false);
        }
      } catch {
        if (!cancelled) {
          setOpenTrips([]);
          setOpenTripsPollFailed(true);
        }
      }
    };
    void tick();
    const id = setInterval(() => void tick(), 4000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [online]);

  const sendPriceOpinion = (tripId: string, opinionKey: string) => {
    const sig = `${tripId}:${opinionKey}`;
    setOpinionBusyKey(sig);
    void submitDriverFareOpinion(tripId, DEMO_DRIVER_ID, opinionKey)
      .catch(() => {
        Alert.alert(t("driver_demo_opinion_fail_title"), t("driver_demo_opinion_fail_body"));
      })
      .finally(() => setOpinionBusyKey(null));
  };

  const onAcceptTrip = (tripId: string) => {
    setAcceptingId(tripId);
    void acceptDemoRide(tripId, DEMO_DRIVER_ID)
      .then(async () => {
        setOpenTrips((prev) => prev.filter((x) => x.id !== tripId));
        const trip = await fetchDemoTrip(tripId);
        if (trip?.status === "matched") {
          navigation.navigate("TripRoute", {
            tripId: trip.id,
            pickupLabel: trip.pickupLabel,
            dropoffLabel: trip.dropoffLabel,
            city: trip.city,
            fareSdg: trip.fareSdg,
            distanceKm: trip.distanceKm,
            estimatedTripMinutes: trip.estimatedTripMinutes,
          });
        }
      })
      .catch((err: unknown) => {
        const msg = err instanceof Error ? err.message : "";
        if (msg === "rider_must_choose_fare") {
          Alert.alert(t("driver_demo_accept_fail_title"), t("driver_demo_accept_need_rider_body"));
        } else {
          Alert.alert(t("driver_demo_accept_fail_title"), msg || t("driver_demo_opinion_fail_body"));
        }
      })
      .finally(() => setAcceptingId(null));
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView
        style={styles.pageScroll}
        contentContainerStyle={styles.pageScrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.brandMini}>Megoo</Text>
          <Text style={styles.screenTitle}>{t("driver_home_title")}</Text>
          <Text style={styles.cityTitle}>{t("driver_pilot_city_title")}</Text>
          <Text style={styles.cityName}>{t(`city_${pilotCity.idKey}`)}</Text>
        </View>

        <View style={styles.mapOuter}>
          <DriverMap city={pilotCity} requests={requests} />
        </View>

        <View style={styles.footer}>
          <View style={[styles.statusCard, online ? styles.statusCardOn : styles.statusCardOff]}>
            <View style={styles.statusTop}>
              <View style={[styles.dot, online ? styles.dotOn : styles.dotOff]} />
              <Text style={[styles.statusLabel, online && styles.statusLabelOn]}>
                {online ? t("driver_home_status_online") : t("driver_home_status_offline")}
              </Text>
            </View>
            <Text style={[styles.statusHint, online && styles.statusHintOn]}>
              {online ? t("driver_home_hint_online") : t("driver_home_hint_offline")}
            </Text>
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.primaryBtn,
                online ? styles.primaryBtnDanger : styles.primaryBtnOk,
                pressed && styles.primaryBtnPressed,
              ]}
              onPress={() => setOnline(!online)}
            >
              <Text style={styles.primaryBtnText}>
                {online ? t("driver_home_go_offline") : t("driver_home_go_online")}
              </Text>
            </Pressable>
          </View>

          <View style={styles.demoOpenSection}>
            <Text style={styles.demoOpenTitle}>{t("driver_demo_open_title")}</Text>
            {!online ? (
              <Text style={styles.demoOpenEmpty}>{t("driver_demo_open_offline")}</Text>
            ) : visibleOpen.length === 0 ? (
              <Text style={styles.demoOpenEmpty}>
                {openTripsPollFailed ? t("driver_demo_open_api_error") : t("driver_demo_open_empty")}
              </Text>
            ) : (
              visibleOpen.map((tr) => {
                  const riderReady = tr.riderChosenOfferId != null;
                  const quote = tr.riderQuotedFareSdg ?? tr.fareSdg;
                  const km = typeof tr.distanceKm === "number" && Number.isFinite(tr.distanceKm) ? tr.distanceKm : null;
                  const etaMin =
                    typeof tr.estimatedTripMinutes === "number" && Number.isFinite(tr.estimatedTripMinutes)
                      ? tr.estimatedTripMinutes
                      : null;
                  return (
                    <View key={tr.id} style={styles.demoOpenCard}>
                      <Text style={styles.demoOpenRoute} numberOfLines={2}>
                        {tr.pickupLabel} → {tr.dropoffLabel}
                      </Text>
                      <Text style={styles.demoOpenMeta}>
                        {tr.riderName} · {tr.city}
                      </Text>
                      {km !== null && etaMin !== null ? (
                        <Text style={styles.demoTripKmEta}>
                          {t("driver_open_trip_km_min", {
                            km: formatKmForUi(km),
                            min: etaMin,
                          })}
                        </Text>
                      ) : null}
                      <Text style={styles.demoOpenQuote}>
                        {t("driver_demo_rider_quoted")}: <Text style={styles.demoOpenQuoteBold}>{quote} SDG</Text>
                      </Text>

                      <Text style={styles.demoOpinionSectionTitle}>{t("driver_demo_price_opinions_title")}</Text>
                      <View style={styles.demoOpinionRow}>
                        {DRIVER_PRICE_OPINION_KEYS.map(({ key, labelKey }) => {
                          const busyHere = opinionBusyKey === `${tr.id}:${key}`;
                          return (
                            <Pressable
                              key={key}
                              accessibilityRole="button"
                              disabled={acceptingId !== null || opinionBusyKey !== null}
                              style={({ pressed }) => [
                                styles.demoOpinionChip,
                                pressed && styles.demoOpinionChipPressed,
                                busyHere && styles.demoOpinionChipBusy,
                              ]}
                              onPress={() => sendPriceOpinion(tr.id, key)}
                            >
                              {busyHere ? (
                                <ActivityIndicator color={theme.primary} size="small" />
                              ) : (
                                <Text style={styles.demoOpinionChipText}>{t(labelKey)}</Text>
                              )}
                            </Pressable>
                          );
                        })}
                      </View>

                      <Text style={styles.demoNegotiationHint}>
                        {riderReady ? t("driver_demo_rider_ready") : t("driver_demo_wait_rider_pick")}
                      </Text>

                      <Pressable
                        accessibilityRole="button"
                        style={({ pressed }) => [
                          styles.demoAcceptBtn,
                          !riderReady && styles.demoAcceptBtnDisabled,
                          pressed && riderReady && styles.demoAcceptBtnPressed,
                          acceptingId === tr.id && styles.demoAcceptBtnBusy,
                        ]}
                        disabled={acceptingId !== null || !riderReady}
                        onPress={() => onAcceptTrip(tr.id)}
                      >
                        {acceptingId === tr.id ? (
                          <ActivityIndicator color={theme.white} />
                        ) : (
                          <Text style={styles.demoAcceptBtnText}>{t("driver_demo_accept")}</Text>
                        )}
                      </Pressable>
                    </View>
                  );
                })
              )}
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>98%</Text>
              <Text style={styles.statLabel}>{t("driver_home_stat_acceptance")}</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>3</Text>
              <Text style={styles.statLabel}>{t("driver_home_stat_trips")}</Text>
            </View>
          </View>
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
  pageScroll: {
    flex: 1,
  },
  pageScrollContent: {
    flexGrow: 1,
    paddingBottom: 28,
  },
  header: {
    paddingHorizontal: theme.space.md,
    paddingTop: 2,
    paddingBottom: 10,
  },
  brandMini: {
    color: theme.white,
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: 0.3,
    marginBottom: 6,
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: theme.white,
    marginBottom: 12,
    letterSpacing: -0.3,
  },
  cityTitle: {
    fontSize: 11,
    fontWeight: "700",
    color: theme.mutedSoft,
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
    height: 260,
    marginHorizontal: theme.space.md,
    marginBottom: 0,
    borderRadius: theme.radiusLg,
    overflow: "hidden",
    ...theme.shadow.soft,
  },
  footer: {
    marginTop: 12,
    paddingHorizontal: theme.space.md,
    paddingTop: 18,
    paddingBottom: 16,
    backgroundColor: theme.surface,
    borderTopLeftRadius: theme.radiusXl,
    borderTopRightRadius: theme.radiusXl,
  },
  statusCard: {
    borderRadius: theme.radiusMd,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    ...theme.shadow.soft,
  },
  statusCardOn: {
    backgroundColor: theme.primary,
    borderColor: theme.primary,
  },
  statusCardOff: {
    backgroundColor: theme.surfaceElevated,
    borderColor: theme.borderSubtle,
  },
  statusTop: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginEnd: 8,
  },
  dotOn: {
    backgroundColor: "#5EEAD4",
  },
  dotOff: {
    backgroundColor: theme.textMuted,
  },
  statusLabel: {
    fontSize: 17,
    fontWeight: "700",
    color: theme.text,
  },
  statusLabelOn: {
    color: theme.white,
  },
  statusHint: {
    fontSize: 14,
    color: theme.textMuted,
    lineHeight: 20,
    marginBottom: 14,
  },
  statusHintOn: {
    color: theme.muted,
  },
  primaryBtn: {
    alignItems: "center",
    paddingVertical: 14,
    borderRadius: theme.radiusMd,
  },
  primaryBtnOk: {
    backgroundColor: theme.primary,
  },
  primaryBtnDanger: {
    backgroundColor: "rgba(255,255,255,0.16)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.35)",
  },
  primaryBtnPressed: {
    opacity: 0.9,
  },
  primaryBtnText: {
    color: theme.white,
    fontSize: 16,
    fontWeight: "700",
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: theme.surfaceElevated,
    borderRadius: theme.radiusMd,
    borderWidth: 1,
    borderColor: theme.borderSubtle,
    paddingVertical: 14,
    paddingHorizontal: 12,
    alignItems: "center",
    ...theme.shadow.soft,
  },
  statValue: {
    fontSize: 22,
    fontWeight: "800",
    color: theme.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: theme.textMuted,
    textAlign: "center",
  },
  demoOpenSection: {
    marginBottom: 16,
  },
  demoOpenTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: theme.textMuted,
    marginBottom: 10,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  demoOpenEmpty: {
    fontSize: 14,
    color: theme.textMuted,
    paddingVertical: 8,
    lineHeight: 20,
  },
  demoOpenCard: {
    backgroundColor: theme.surfaceElevated,
    borderRadius: theme.radiusMd,
    borderWidth: 1,
    borderColor: theme.borderSubtle,
    padding: 14,
    marginBottom: 12,
    ...theme.shadow.soft,
  },
  demoOpenRoute: {
    fontSize: 16,
    fontWeight: "800",
    color: theme.text,
    marginBottom: 6,
    letterSpacing: -0.2,
  },
  demoOpenMeta: {
    fontSize: 13,
    color: theme.textMuted,
    marginBottom: 6,
  },
  demoTripKmEta: {
    fontSize: 15,
    fontWeight: "700",
    color: theme.text,
    marginBottom: 10,
  },
  demoOpenQuote: {
    fontSize: 14,
    color: theme.text,
    marginBottom: 12,
  },
  demoOpenQuoteBold: {
    fontWeight: "800",
    color: theme.primary,
    fontSize: 16,
  },
  demoOpinionSectionTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: theme.textMuted,
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
  demoOpinionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 10,
  },
  demoOpinionChip: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: theme.radiusSm,
    borderWidth: 1.5,
    borderColor: theme.primary,
    backgroundColor: theme.primarySoft,
    minWidth: 88,
    alignItems: "center",
  },
  demoOpinionChipPressed: { opacity: 0.88 },
  demoOpinionChipBusy: { opacity: 0.75 },
  demoOpinionChipText: {
    fontSize: 13,
    fontWeight: "700",
    color: theme.primary,
  },
  demoNegotiationHint: {
    fontSize: 13,
    color: theme.textMuted,
    lineHeight: 18,
    marginBottom: 12,
  },
  demoAcceptBtn: {
    alignSelf: "stretch",
    alignItems: "center",
    backgroundColor: theme.primary,
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderRadius: theme.radiusMd,
  },
  demoAcceptBtnDisabled: {
    backgroundColor: "#94A3B8",
  },
  demoAcceptBtnPressed: { opacity: 0.9 },
  demoAcceptBtnBusy: { opacity: 0.85 },
  demoAcceptBtnText: {
    color: theme.white,
    fontSize: 15,
    fontWeight: "700",
  },
});
