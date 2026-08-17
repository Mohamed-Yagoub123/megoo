import * as React from "react";
import { useTranslation } from "react-i18next";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { MOCK_EARNINGS_TODAY } from "../../data/mockEarnings";
import { theme } from "../../theme";

function formatSdg(n: number): string {
  return `${n.toLocaleString()} SDG`;
}

export function EarningsScreen() {
  const { t } = useTranslation();

  const todayTotal = React.useMemo(
    () => MOCK_EARNINGS_TODAY.reduce((s, row) => s + row.fareSdg, 0),
    [],
  );

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <Text style={styles.screenTitle}>{t("earnings_title")}</Text>

      <View style={styles.summary}>
        <Text style={styles.period}>{t("earnings_period_today")}</Text>
        <Text style={styles.total}>{formatSdg(todayTotal)}</Text>
        <Text style={styles.summaryHint}>{t("earnings_summary_label")}</Text>
      </View>

      <Text style={styles.sectionLabel}>{t("earnings_trip_section")}</Text>

      <FlatList
        data={MOCK_EARNINGS_TODAY}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={styles.rowTop}>
              <Text style={styles.time}>{item.completedAtLabel}</Text>
              <Text style={styles.fare}>{formatSdg(item.fareSdg)}</Text>
            </View>
            <Text style={styles.route} numberOfLines={2}>
              {item.pickup}
            </Text>
            <View style={styles.routeArrowRow}>
              <View style={styles.routeDot} />
              <View style={styles.routeLine} />
              <View style={[styles.routeDot, styles.routeDotEnd]} />
            </View>
            <Text style={styles.route} numberOfLines={2}>
              {item.dropoff}
            </Text>
            <Text style={styles.tripId}>{item.id}</Text>
          </View>
        )}
        ListFooterComponent={null}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: theme.surface,
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: theme.text,
    marginBottom: 14,
    marginTop: 4,
    paddingHorizontal: theme.space.md,
    letterSpacing: -0.4,
  },
  summary: {
    marginHorizontal: theme.space.md,
    marginBottom: 18,
    backgroundColor: theme.primary,
    borderRadius: theme.radiusLg,
    padding: 18,
    ...theme.shadow.card,
  },
  period: {
    fontSize: 12,
    fontWeight: "700",
    color: theme.mutedSoft,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginBottom: 8,
  },
  total: {
    fontSize: 32,
    fontWeight: "800",
    color: theme.white,
    marginBottom: 6,
    letterSpacing: -0.5,
  },
  summaryHint: {
    fontSize: 13,
    color: theme.muted,
    lineHeight: 18,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: theme.textMuted,
    paddingHorizontal: theme.space.md,
    marginBottom: 10,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  list: {
    paddingHorizontal: theme.space.md,
    paddingBottom: 32,
    flexGrow: 1,
  },
  row: {
    backgroundColor: theme.surfaceElevated,
    borderRadius: theme.radiusMd,
    borderWidth: 1,
    borderColor: theme.borderSubtle,
    padding: 14,
    marginBottom: 10,
    ...theme.shadow.soft,
  },
  rowTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  tripId: {
    marginTop: 12,
    fontSize: 12,
    fontWeight: "600",
    color: theme.textMuted,
  },
  time: {
    fontSize: 13,
    color: theme.textMuted,
    fontWeight: "600",
  },
  route: {
    fontSize: 15,
    fontWeight: "700",
    color: theme.text,
    lineHeight: 21,
  },
  routeArrowRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 8,
    paddingStart: 4,
  },
  routeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.primary,
  },
  routeDotEnd: {
    backgroundColor: theme.success,
  },
  routeLine: {
    width: 18,
    height: 2,
    backgroundColor: theme.border,
    marginHorizontal: 4,
  },
  fare: {
    fontSize: 16,
    fontWeight: "800",
    color: theme.primary,
  },
});
