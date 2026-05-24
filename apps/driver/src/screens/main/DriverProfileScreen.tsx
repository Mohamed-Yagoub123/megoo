import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { Alert, I18nManager, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { setAppLanguage } from "../../../i18n/config";
import { theme } from "../../theme";

function stubAlert(t: (k: string) => string) {
  Alert.alert("", t("profile_coming_soon"));
}

type RowProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  value?: string;
};

function ProfileRow({ icon, label, onPress, value }: RowProps) {
  const rtl = I18nManager.isRTL;
  return (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
      onPress={onPress}
    >
      <Ionicons name={icon} size={22} color={theme.primary} style={styles.rowIcon} />
      <Text style={styles.rowLabel}>{label}</Text>
      {value ? <Text style={styles.rowValue}>{value}</Text> : null}
      <Ionicons
        name="chevron-forward"
        size={18}
        color={theme.textMuted}
        style={rtl ? styles.rowChevronRtl : undefined}
      />
    </Pressable>
  );
}

export function DriverProfileScreen() {
  const { t, i18n } = useTranslation();
  const navigation = useNavigation();

  const openSupportChat = () => {
    navigation.getParent()?.navigate("SupportChat" as never);
  };

  const openDynamicPricing = () => {
    navigation.getParent()?.navigate("DynamicPricing" as never);
  };
  const displayName = t("profile_name_fallback");
  const initial = displayName.charAt(0).toUpperCase();
  const langLabel = i18n.language.startsWith("ar") ? t("toggle_ar") : t("toggle_en");

  const pickLanguage = () => {
    Alert.alert(t("profile_language"), undefined, [
      { text: t("toggle_en"), onPress: () => void setAppLanguage("en") },
      { text: t("toggle_ar"), onPress: () => void setAppLanguage("ar") },
      { text: t("common_cancel"), style: "cancel" },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={styles.screenTitle}>{t("profile_title")}</Text>

        <View style={styles.hero}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initial}</Text>
          </View>
          <Text style={styles.heroName}>{displayName}</Text>
          <Text style={styles.heroHint}>{t("profile_header_hint")}</Text>
        </View>

        <Text style={styles.sectionTitle}>{t("profile_vehicle_section")}</Text>
        <View style={styles.card}>
          <ProfileRow
            icon="car-outline"
            label={t("profile_vehicle_model_stub")}
            value={t("profile_vehicle_plate_stub")}
            onPress={() => stubAlert(t)}
          />
          <ProfileRow
            icon="document-text-outline"
            label={t("profile_documents_row")}
            onPress={() => stubAlert(t)}
          />
        </View>

        <Text style={styles.sectionTitle}>{t("profile_section_preferences")}</Text>
        <View style={styles.card}>
          <ProfileRow
            icon="language-outline"
            label={t("profile_language")}
            value={langLabel}
            onPress={pickLanguage}
          />
        </View>

        <Text style={styles.sectionTitle}>{t("profile_section_pricing")}</Text>
        <View style={styles.card}>
          <ProfileRow
            icon="pulse-outline"
            label={t("profile_dynamic_pricing")}
            onPress={openDynamicPricing}
          />
        </View>

        <Text style={styles.sectionTitle}>{t("profile_support_section")}</Text>
        <View style={styles.card}>
          <ProfileRow
            icon="help-circle-outline"
            label={t("profile_help")}
            onPress={openSupportChat}
          />
          <ProfileRow
            icon="chatbubble-outline"
            label={t("profile_contact")}
            onPress={openSupportChat}
          />
        </View>

        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [styles.signOut, pressed && styles.signOutPressed]}
          onPress={() => stubAlert(t)}
        >
          <Text style={styles.signOutText}>{t("profile_sign_out")}</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: theme.surface,
  },
  scroll: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: theme.text,
    marginBottom: 16,
    marginTop: 4,
  },
  hero: {
    alignItems: "center",
    marginBottom: 24,
    paddingVertical: 8,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: theme.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  avatarText: {
    color: theme.white,
    fontSize: 36,
    fontWeight: "700",
  },
  heroName: {
    fontSize: 20,
    fontWeight: "700",
    color: theme.text,
  },
  heroHint: {
    fontSize: 12,
    color: theme.textMuted,
    textAlign: "center",
    marginTop: 8,
    paddingHorizontal: 16,
    lineHeight: 17,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: theme.textMuted,
    marginBottom: 8,
    marginTop: 8,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: theme.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 8,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E2E8F0",
  },
  rowPressed: {
    backgroundColor: "#F8FAFC",
  },
  rowIcon: {
    marginEnd: 12,
  },
  rowChevronRtl: {
    transform: [{ scaleX: -1 }],
  },
  rowLabel: {
    flex: 1,
    fontSize: 16,
    color: theme.text,
    fontWeight: "500",
  },
  rowValue: {
    fontSize: 14,
    color: theme.textMuted,
    marginEnd: 6,
    maxWidth: "42%",
  },
  signOut: {
    marginTop: 24,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.danger,
    alignItems: "center",
  },
  signOutPressed: {
    opacity: 0.88,
  },
  signOutText: {
    color: theme.danger,
    fontSize: 16,
    fontWeight: "700",
  },
});
