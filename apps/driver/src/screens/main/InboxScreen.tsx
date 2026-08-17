import * as React from "react";
import { useTranslation } from "react-i18next";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { MOCK_INBOX } from "../../data/mockInbox";
import { theme } from "../../theme";

export function InboxScreen() {
  const { t } = useTranslation();

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <Text style={styles.screenTitle}>{t("inbox_title")}</Text>

      <FlatList
        data={MOCK_INBOX}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.row,
              item.unread && styles.rowUnread,
              pressed && styles.rowPressed,
            ]}
          >
            <View style={styles.rowTop}>
              <Text style={styles.title} numberOfLines={1}>
                {t(item.titleKey)}
              </Text>
              <Text style={styles.time}>{t(item.timeKey)}</Text>
            </View>
            <Text style={styles.preview} numberOfLines={2}>
              {t(item.previewKey)}
            </Text>
            {item.unread ? <View style={styles.unreadDot} /> : null}
          </Pressable>
        )}
        ListEmptyComponent={<Text style={styles.empty}>{t("inbox_empty")}</Text>}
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
    position: "relative",
    ...theme.shadow.soft,
  },
  rowUnread: {
    borderColor: "rgba(30, 58, 95, 0.22)",
    backgroundColor: theme.primarySoft,
  },
  rowPressed: {
    opacity: 0.92,
  },
  rowTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
    paddingEnd: 18,
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: "700",
    color: theme.text,
  },
  time: {
    fontSize: 12,
    color: theme.textMuted,
    marginStart: 8,
    fontWeight: "600",
  },
  preview: {
    fontSize: 14,
    color: theme.textMuted,
    lineHeight: 20,
  },
  unreadDot: {
    position: "absolute",
    top: 16,
    end: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.primary,
  },
  empty: {
    textAlign: "center",
    color: theme.textMuted,
    marginTop: 32,
    fontSize: 15,
  },
});
