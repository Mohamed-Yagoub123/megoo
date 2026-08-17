import { useNavigation, useRoute } from "@react-navigation/native";
import type { RouteProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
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

import {
  DEMO_RIDER_ID,
  fetchDemoNegotiation,
  fetchDemoTrip,
  riderChooseDemoFare,
  RIDER_SELECT_ORIGINAL_FARE,
  type DemoNegotiation,
} from "../../lib/demoRideApi";
import type { HomeStackParamList } from "../../navigation/types";
import { theme } from "../../theme";

/** Mirrors API `RIDER_CHOSE_ORIGINAL_FARE`. */
const RIDER_ORIGINAL_SENTINEL = "__ORIGINAL__";

export function BidBoardScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  const route = useRoute<RouteProp<HomeStackParamList, "BidBoard">>();
  const { pickup, dropoff, proposedFare, tripId } = route.params;

  const [nego, setNego] = React.useState<DemoNegotiation | null>(null);
  const [tripEnded, setTripEnded] = React.useState(false);
  const [pollErr, setPollErr] = React.useState(false);
  const [choosing, setChoosing] = React.useState(false);
  const mapOpenedRef = React.useRef(false);

  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: t("bid_title"),
      headerBackTitle: t("common_back"),
    });
  }, [navigation, t]);

  React.useEffect(() => {
    let cancelled = false;
    const tick = async () => {
      try {
        const n = await fetchDemoNegotiation(tripId);
        if (cancelled) return;
        if (n === null) {
          const trip = await fetchDemoTrip(tripId);
          if (cancelled) return;
          if (trip?.status === "matched" && !mapOpenedRef.current) {
            mapOpenedRef.current = true;
            navigation.replace("TripRoute", {
              tripId: trip.id,
              pickupLabel: trip.pickupLabel,
              dropoffLabel: trip.dropoffLabel,
              city: trip.city,
              fareSdg: trip.fareSdg,
              distanceKm: trip.distanceKm,
              estimatedTripMinutes: trip.estimatedTripMinutes,
            });
            return;
          }
          setTripEnded(true);
          setNego(null);
          setPollErr(false);
          return;
        }
        setNego(n);
        setTripEnded(false);
        setPollErr(false);
      } catch {
        if (!cancelled) setPollErr(true);
      }
    };
    void tick();
    const id = setInterval(() => void tick(), 3000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [tripId]);

  const meta = React.useMemo(
    () => [
      { key: "pickup", label: t("ride_pickup"), value: pickup },
      { key: "drop", label: t("ride_dropoff"), value: dropoff },
      {
        key: "fare",
        label: t("bid_your_original_label"),
        value: `${nego?.riderQuotedFareSdg ?? proposedFare} SDG`,
      },
    ],
    [dropoff, nego?.riderQuotedFareSdg, pickup, proposedFare, t],
  );

  const chosenId = nego?.riderChosenOfferId ?? null;
  const hasChosen = chosenId !== null;

  const sortedOpinions = React.useMemo(() => {
    const list = nego?.driverFareOpinions ?? [];
    return [...list].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  }, [nego?.driverFareOpinions]);

  const pickFare = (choice: string) => {
    if (hasChosen || choosing) return;
    setChoosing(true);
    void riderChooseDemoFare(tripId, DEMO_RIDER_ID, choice)
      .then(() => fetchDemoNegotiation(tripId))
      .then((n) => {
        if (n) setNego(n);
      })
      .catch(() => {
        Alert.alert(t("bid_pick_fail_title"), t("bid_pick_fail_body"));
      })
      .finally(() => setChoosing(false));
  };

  return (
    <View style={styles.wrap}>
      <View style={styles.timerBanner}>
        <Text style={styles.timerLabel}>{t("bid_timer_label")}</Text>
        <Text style={styles.timer}>—</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={styles.section}>{t("bid_offers_section")}</Text>
        {meta.map((item) => (
          <View key={item.key} style={styles.metaRow}>
            <Text style={styles.metaLab}>{item.label}</Text>
            <Text style={styles.metaVal}>{item.value}</Text>
          </View>
        ))}

        {pollErr ? (
          <Text style={styles.warn}>{t("bid_poll_error")}</Text>
        ) : null}

        {tripEnded ? (
          <View style={styles.doneBanner}>
            <Text style={styles.doneTitle}>{t("bid_trip_closed_title")}</Text>
            <Text style={styles.doneSub}>{t("bid_trip_closed_sub")}</Text>
          </View>
        ) : !nego ? (
          <View style={styles.loadingRow}>
            <ActivityIndicator color={theme.primary} />
            <Text style={styles.loadingLabel}>{t("bid_loading_negotiation")}</Text>
          </View>
        ) : (
          <>
            <Text style={styles.pickHint}>{t("bid_pick_hint")}</Text>

            <Pressable
              accessibilityRole="button"
              disabled={hasChosen || choosing}
              onPress={() => pickFare(RIDER_SELECT_ORIGINAL_FARE)}
              style={({ pressed }) => [
                styles.optionCard,
                chosenId === RIDER_ORIGINAL_SENTINEL && styles.optionCardChosen,
                hasChosen && chosenId !== RIDER_ORIGINAL_SENTINEL && styles.optionCardMuted,
                pressed && styles.optionCardPressed,
              ]}
            >
              <Text style={styles.optionTitle}>{t("bid_option_keep_yours")}</Text>
              <Text style={styles.optionSub}>
                {nego.riderQuotedFareSdg} SDG · {t("bid_option_you_proposed")}
              </Text>
            </Pressable>

            {sortedOpinions.length === 0 ? (
              <View style={styles.waitOpinions}>
                <Text style={styles.waitOpinionsTitle}>{t("bid_waiting_driver_opinions_title")}</Text>
                <Text style={styles.waitOpinionsSub}>{t("bid_waiting_driver_opinions_sub")}</Text>
              </View>
            ) : (
              sortedOpinions.map((op) => {
                const labelKey = `bid_opinion_${op.opinionKey}`;
                const opinionLabel = t(labelKey, { defaultValue: op.opinionKey });
                const selected = chosenId === op.id;
                return (
                  <Pressable
                    key={op.id}
                    accessibilityRole="button"
                    disabled={hasChosen || choosing}
                    onPress={() => pickFare(op.id)}
                    style={({ pressed }) => [
                      styles.optionCard,
                      selected && styles.optionCardChosen,
                      hasChosen && !selected && styles.optionCardMuted,
                      pressed && styles.optionCardPressed,
                    ]}
                  >
                    <Text style={styles.optionTitle}>
                      {op.driverName} · {op.amountSdg} SDG
                    </Text>
                    <Text style={styles.optionSub}>{opinionLabel}</Text>
                  </Pressable>
                );
              })
            )}

            {hasChosen ? (
              <View style={styles.chosenBanner}>
                <Text style={styles.chosenTitle}>{t("bid_you_chose_title")}</Text>
                <Text style={styles.chosenSub}>
                  {chosenId === RIDER_ORIGINAL_SENTINEL
                    ? t("bid_you_chose_original", { amount: nego.riderQuotedFareSdg })
                    : t("bid_you_chose_driver", {
                        amount: nego.fareSdg,
                      })}
                </Text>
              </View>
            ) : null}

            {choosing ? (
              <View style={styles.loadingRow}>
                <ActivityIndicator color={theme.primary} />
              </View>
            ) : null}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    backgroundColor: theme.surface,
  },
  timerBanner: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 16,
    backgroundColor: theme.primary,
  },
  timerLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.muted,
  },
  timer: {
    fontSize: 22,
    fontWeight: "800",
    color: theme.white,
    letterSpacing: 0.5,
  },
  scroll: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 32,
  },
  section: {
    fontSize: 18,
    fontWeight: "800",
    color: theme.text,
    marginBottom: 14,
    letterSpacing: -0.2,
  },
  metaRow: {
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.borderSubtle,
  },
  metaLab: {
    fontSize: 12,
    color: theme.textMuted,
    marginBottom: 4,
    fontWeight: "600",
  },
  metaVal: {
    fontSize: 16,
    color: theme.text,
    fontWeight: "600",
  },
  pickHint: {
    fontSize: 14,
    color: theme.textMuted,
    lineHeight: 20,
    marginTop: 8,
    marginBottom: 14,
  },
  optionCard: {
    borderRadius: theme.radiusMd,
    borderWidth: 1.5,
    borderColor: theme.border,
    backgroundColor: theme.surfaceElevated,
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 10,
    ...theme.shadow.soft,
  },
  optionCardChosen: {
    borderColor: theme.primary,
    borderWidth: 2,
    backgroundColor: theme.primarySoft,
  },
  optionCardMuted: {
    opacity: 0.5,
  },
  optionCardPressed: {
    opacity: 0.92,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: theme.text,
    marginBottom: 4,
  },
  optionSub: {
    fontSize: 13,
    color: theme.textMuted,
  },
  waitOpinions: {
    marginTop: 8,
    marginBottom: 12,
    padding: 16,
    backgroundColor: theme.primarySoft,
    borderRadius: theme.radiusMd,
    borderWidth: 1,
    borderColor: "rgba(30, 58, 95, 0.1)",
  },
  waitOpinionsTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: theme.text,
    marginBottom: 6,
  },
  waitOpinionsSub: {
    fontSize: 13,
    color: theme.textMuted,
    lineHeight: 18,
  },
  chosenBanner: {
    marginTop: 12,
    padding: 16,
    borderRadius: theme.radiusMd,
    backgroundColor: theme.successSoft,
    borderWidth: 1,
    borderColor: "rgba(15, 118, 110, 0.28)",
  },
  chosenTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: theme.success,
    marginBottom: 6,
  },
  chosenSub: {
    fontSize: 14,
    color: theme.text,
    lineHeight: 20,
  },
  doneBanner: {
    marginTop: 16,
    padding: 16,
    borderRadius: theme.radiusMd,
    backgroundColor: theme.primarySoft,
    borderWidth: 1,
    borderColor: theme.border,
  },
  doneTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: theme.text,
    marginBottom: 8,
  },
  doneSub: {
    fontSize: 14,
    color: theme.textMuted,
    lineHeight: 20,
  },
  loadingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 16,
    marginBottom: 8,
  },
  loadingLabel: {
    fontSize: 14,
    color: theme.textMuted,
  },
  warn: {
    marginTop: 12,
    fontSize: 13,
    color: theme.warning,
  },
});
