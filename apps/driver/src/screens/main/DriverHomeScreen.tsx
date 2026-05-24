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
  PILOT_CITIES,
  type PilotCity,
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

const CITY_NAME_BY_PILOT_ID: Record<string, string> = {
  khartoum: "Khartoum",
  omdurman: "Omdurman",
  bahri: "Bahri",
};

export function DriverHomeScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<DriverHomeStackParamList>>();
  const [online, setOnline] = React.useState(false);
  const [cityId, setCityId] = React.useState(DEFAULT_PILOT_CITY_ID);
  const [openTrips, setOpenTrips] = React.useState<DemoOpenTripRow[]>([]);
  const [openTripsPollFailed, setOpenTripsPollFailed] = React.useState(false);
  const [acceptingId, setAcceptingId] = React.useState<string | null>(null);
  const [opinionBusyKey, setOpinionBusyKey] = React.useState<string | null>(null);

  const pilotCity = React.useMemo(() => getPilotCityById(cityId), [cityId]);
  const requests = useMockOpenRequests(pilotCity, 4);

  const visibleOpen = React.useMemo(() => {
    const want = CITY_NAME_BY_PILOT_ID[pilotCity.id];
    return openTrips.filter((tr) => tr.city === want);
  }, [openTrips, pilotCity.id]);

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

  const cityLabel = React.useCallback(
    (c: PilotCity) => t(`city_${c.idKey}`),
    [t],
  );

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView
        style={styles.pageScroll}
        contentContainerStyle={styles.pageScrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator
      >
        <View style={styles.header}>
          <Text style={styles.screenTitle}>{t("driver_home_title")}</Text>
          <Text style={styles.cityTitle}>{t("driver_pilot_city_title")}</Text>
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
          <DriverMap city={pilotCity} requests={requests} />
        </View>

        <View style={styles.footer}>
          <View style={[styles.statusCard, online ? styles.statusCardOn : styles.statusCardOff]}>
            <View style={styles.statusTop}>
              <View style={[styles.dot, online ? styles.dotOn : styles.dotOff]} />
              <Text style={styles.statusLabel}>
                {online ? t("driver_home_status_online") : t("driver_home_status_offline")}
              </Text>
            </View>
            <Text style={styles.statusHint}>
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
              <>
                <Text style={styles.demoOpenEmpty}>
                  {openTripsPollFailed ? t("driver_demo_open_api_error") : t("driver_demo_open_empty")}
                </Text>
                {openTripsPollFailed ? (
                  <Text style={styles.demoOpenDebug}>{t("driver_demo_open_api_hint")}</Text>
                ) : null}
              </>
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
                        <>
                          <Text style={styles.demoTripKmEta}>
                            {t("driver_open_trip_km_min", {
                              km: formatKmForUi(km),
                              min: etaMin,
                            })}
                          </Text>
                          <Text style={styles.demoTripEtaNote}>{t("driver_open_trip_eta_note")}</Text>
                        </>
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
    backgroundColor: theme.surface,
  },
  pageScroll: {
    flex: 1,
  },
  pageScrollContent: {
    flexGrow: 1,
    paddingBottom: 24,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 8,
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: theme.text,
    marginBottom: 8,
    marginTop: 4,
  },
  cityTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: theme.textMuted,
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  chipsRow: {
    flexDirection: "row",
    paddingEnd: 8,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipOff: {
    borderColor: "#CBD5E1",
    backgroundColor: theme.white,
  },
  chipOn: {
    borderColor: theme.primary,
    backgroundColor: theme.primary,
  },
  chipPressed: { opacity: 0.9 },
  chipText: {
    color: theme.text,
    fontSize: 14,
    fontWeight: "700",
  },
  chipTextOn: {
    color: theme.white,
  },
  mapOuter: {
    height: 240,
    marginHorizontal: 16,
    marginBottom: 8,
  },
  footer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  statusCard: {
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
  },
  statusCardOn: {
    backgroundColor: "rgba(34, 197, 94, 0.12)",
    borderColor: "rgba(34, 197, 94, 0.35)",
  },
  statusCardOff: {
    backgroundColor: theme.white,
    borderColor: "#E2E8F0",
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
    backgroundColor: theme.success,
  },
  dotOff: {
    backgroundColor: theme.textMuted,
  },
  statusLabel: {
    fontSize: 17,
    fontWeight: "700",
    color: theme.text,
  },
  statusHint: {
    fontSize: 14,
    color: theme.textMuted,
    lineHeight: 20,
    marginBottom: 14,
  },
  primaryBtn: {
    alignItems: "center",
    paddingVertical: 14,
    borderRadius: 12,
  },
  primaryBtnOk: {
    backgroundColor: theme.primary,
  },
  primaryBtnDanger: {
    backgroundColor: theme.danger,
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
    backgroundColor: theme.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingVertical: 14,
    paddingHorizontal: 12,
    alignItems: "center",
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
    marginBottom: 14,
  },
  demoOpenTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: theme.textMuted,
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  demoOpenEmpty: {
    fontSize: 14,
    color: theme.textMuted,
    paddingVertical: 8,
  },
  demoOpenDebug: {
    fontSize: 12,
    color: theme.textMuted,
    lineHeight: 18,
    marginTop: 2,
  },
  demoOpenCard: {
    backgroundColor: theme.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 12,
    marginBottom: 10,
  },
  demoOpenRoute: {
    fontSize: 15,
    fontWeight: "700",
    color: theme.text,
    marginBottom: 6,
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
    marginBottom: 4,
  },
  demoTripEtaNote: {
    fontSize: 11,
    color: theme.textMuted,
    marginBottom: 10,
    lineHeight: 15,
  },
  demoOpenQuote: {
    fontSize: 14,
    color: theme.text,
    marginBottom: 10,
  },
  demoOpenQuoteBold: {
    fontWeight: "800",
    color: theme.primary,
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
    borderRadius: 10,
    borderWidth: 1,
    borderColor: theme.primary,
    backgroundColor: theme.white,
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
    alignSelf: "flex-start",
    backgroundColor: theme.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  demoAcceptBtnDisabled: {
    backgroundColor: "#94A3B8",
  },
  demoAcceptBtnPressed: { opacity: 0.9 },
  demoAcceptBtnBusy: { opacity: 0.85 },
  demoAcceptBtnText: {
    color: theme.white,
    fontSize: 14,
    fontWeight: "700",
  },
});
