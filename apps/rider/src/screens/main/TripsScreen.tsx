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
          <Text style={styles.tripId}>{item.id}</Text>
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
        <Text style={styles.date}>{item.dateLabel}</Text>
        <Text style={styles.route} numberOfLines={2}>
          {item.pickup} → {item.dropoff}
        </Text>
        <Text style={styles.fare}>
          {t("trips_fare_label")}: {item.fareLabel}
        </Text>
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
        <Text style={styles.hint}>{t("trips_search_hint")}</Text>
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
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: theme.text,
    marginBottom: 12,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.white,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    paddingStart: 12,
    paddingEnd: 8,
    minHeight: 46,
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
  hint: {
    marginTop: 8,
    fontSize: 12,
    color: theme.textMuted,
    lineHeight: 16,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    flexGrow: 1,
  },
  card: {
    backgroundColor: theme.white,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  cardTop: {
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
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeOk: {
    backgroundColor: "rgba(34, 197, 94, 0.15)",
  },
  badgeDanger: {
    backgroundColor: "rgba(220, 38, 38, 0.12)",
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "700",
  },
  badgeTextOk: {
    color: "#15803D",
  },
  badgeTextDanger: {
    color: theme.danger,
  },
  date: {
    fontSize: 13,
    color: theme.textMuted,
    marginBottom: 6,
  },
  route: {
    fontSize: 15,
    fontWeight: "600",
    color: theme.text,
    lineHeight: 20,
    marginBottom: 8,
  },
  fare: {
    fontSize: 14,
    color: theme.textMuted,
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
