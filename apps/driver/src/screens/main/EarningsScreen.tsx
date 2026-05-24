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
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={styles.rowTop}>
              <Text style={styles.tripId}>{item.id}</Text>
              <Text style={styles.time}>{item.completedAtLabel}</Text>
            </View>
            <Text style={styles.route} numberOfLines={2}>
              {item.pickup} → {item.dropoff}
            </Text>
            <Text style={styles.fare}>{formatSdg(item.fareSdg)}</Text>
          </View>
        )}
        ListFooterComponent={<Text style={styles.footer}>{t("earnings_stub_footer")}</Text>}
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
    fontSize: 22,
    fontWeight: "700",
    color: theme.text,
    marginBottom: 12,
    marginTop: 4,
    paddingHorizontal: 16,
  },
  summary: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: theme.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 16,
  },
  period: {
    fontSize: 13,
    fontWeight: "700",
    color: theme.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  total: {
    fontSize: 28,
    fontWeight: "800",
    color: theme.primary,
    marginBottom: 4,
  },
  summaryHint: {
    fontSize: 13,
    color: theme.textMuted,
    lineHeight: 18,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: theme.textMuted,
    paddingHorizontal: 16,
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 32,
    flexGrow: 1,
  },
  row: {
    backgroundColor: theme.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 14,
    marginBottom: 10,
  },
  rowTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  tripId: {
    fontSize: 13,
    fontWeight: "700",
    color: theme.primary,
  },
  time: {
    fontSize: 13,
    color: theme.textMuted,
  },
  route: {
    fontSize: 15,
    fontWeight: "600",
    color: theme.text,
    lineHeight: 20,
    marginBottom: 8,
  },
  fare: {
    fontSize: 15,
    fontWeight: "700",
    color: theme.text,
  },
  footer: {
    fontSize: 12,
    color: theme.textMuted,
    textAlign: "center",
    marginTop: 8,
    lineHeight: 17,
    paddingHorizontal: 8,
  },
});
