import { Ionicons } from "@expo/vector-icons";
import * as React from "react";
import { useTranslation } from "react-i18next";
import {
  FlatList,
  Keyboard,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { MOCK_TRIPS, type TripRecord } from "../../data/mockTrips";
import { theme } from "../../theme";

function matchesQuery(trip: TripRecord, q: string, statusLabel: string): boolean {
  const needle = q.trim().toLowerCase();
  if (!needle) return true;
  const hay = [
    trip.id,
    trip.dateLabel,
    trip.pickup,
    trip.dropoff,
    trip.fareLabel,
    statusLabel,
  ]
    .join(" ")
    .toLowerCase();
  return hay.includes(needle);
}

export function TripsScreen() {
  const { t } = useTranslation();
  const [query, setQuery] = React.useState("");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MOCK_TRIPS;
    return MOCK_TRIPS.filter((trip) =>
      matchesQuery(trip, q, t(`trips_status_${trip.status}`)),
    );
  }, [query, t]);

  const renderItem = React.useCallback(
    ({ item }: { item: TripRecord }) => (
      <View style={styles.card}>
        <View style={styles.cardTop}>
          <Text style={styles.date}>{item.dateLabel}</Text>
          <View
            style={[
              styles.badge,
              item.status === "cancelled" ? styles.badgeDanger : styles.badgeOk,
            ]}
          >
            <Text
              style={[
                styles.badgeText,
                item.status === "cancelled" ? styles.badgeTextDanger : styles.badgeTextOk,
              ]}
            >
              {t(`trips_status_${item.status}`)}
            </Text>
          </View>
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
        <View style={styles.cardBottom}>
          <Text style={styles.tripId}>{item.id}</Text>
          <Text style={styles.fare}>{item.fareLabel}</Text>
        </View>
      </View>
    ),
    [t],
  );

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.title}>{t("trips_title")}</Text>
        <View style={styles.searchRow}>
          <Ionicons name="search" size={20} color={theme.textMuted} style={styles.searchIcon} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder={t("trips_search_ph")}
            placeholderTextColor={theme.textMuted}
            style={styles.searchInput}
            returnKeyType="search"
            accessibilityLabel={t("trips_search_ph")}
          />
          {query.length > 0 ? (
            <Pressable
              accessibilityRole="button"
              hitSlop={12}
              onPress={() => setQuery("")}
              style={({ pressed }) => [styles.clearBtn, pressed && styles.clearPressed]}
            >
              <Ionicons name="close-circle" size={22} color={theme.textMuted} />
            </Pressable>
          ) : null}
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        onScrollBeginDrag={() => Keyboard.dismiss()}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyTitle}>
              {query.trim() ? t("trips_no_results") : t("trips_empty_sub")}
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: theme.surface,
  },
  header: {
    paddingHorizontal: theme.space.md,
    paddingBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: theme.text,
    marginBottom: 14,
    marginTop: 4,
    letterSpacing: -0.4,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.surfaceElevated,
    borderWidth: 1,
    borderColor: theme.borderSubtle,
    borderRadius: theme.radiusMd,
    paddingStart: 12,
    paddingEnd: 8,
    minHeight: 48,
    ...theme.shadow.soft,
  },
  searchIcon: {
    marginEnd: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: theme.text,
    paddingVertical: Platform.OS === "ios" ? 10 : 8,
  },
  clearBtn: {
    padding: 4,
  },
  clearPressed: { opacity: 0.7 },
  listContent: {
    paddingHorizontal: theme.space.md,
    paddingBottom: 24,
    flexGrow: 1,
  },
  card: {
    backgroundColor: theme.surfaceElevated,
    borderRadius: theme.radiusMd,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: theme.borderSubtle,
    ...theme.shadow.soft,
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  tripId: {
    fontSize: 12,
    fontWeight: "600",
    color: theme.textMuted,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeOk: {
    backgroundColor: theme.successSoft,
  },
  badgeDanger: {
    backgroundColor: theme.dangerSoft,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "700",
  },
  badgeTextOk: {
    color: theme.success,
  },
  badgeTextDanger: {
    color: theme.danger,
  },
  date: {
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
    flex: 0,
    width: 18,
    height: 2,
    backgroundColor: theme.border,
    marginHorizontal: 4,
  },
  cardBottom: {
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.borderSubtle,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  fare: {
    fontSize: 16,
    fontWeight: "800",
    color: theme.primary,
  },
  emptyWrap: {
    paddingVertical: 48,
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 15,
    color: theme.textMuted,
    textAlign: "center",
    lineHeight: 22,
  },
});
