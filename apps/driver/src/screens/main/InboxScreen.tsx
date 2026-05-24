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
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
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
        ListEmptyComponent={
          <Text style={styles.empty}>{t("inbox_empty")}</Text>
        }
        ListFooterComponent={<Text style={styles.footer}>{t("inbox_stub_footer")}</Text>}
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
    position: "relative",
  },
  rowPressed: {
    opacity: 0.92,
    backgroundColor: "#F8FAFC",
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
  footer: {
    fontSize: 12,
    color: theme.textMuted,
    textAlign: "center",
    marginTop: 8,
    lineHeight: 17,
    paddingHorizontal: 8,
  },
});
