import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import * as React from "react";
import { useTranslation } from "react-i18next";
import {
  Alert,
  I18nManager,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAuth } from "../../context/AuthContext";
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

export function ProfileScreen() {
  const { t, i18n } = useTranslation();
  const navigation = useNavigation();
  const { signOut } = useAuth();

  const openSupportChat = () => {
    navigation.getParent()?.navigate("SupportChat" as never);
  };

  const displayName = t("profile_name_fallback");
  const initial = displayName.charAt(0).toUpperCase();
  const langLabel = i18n.language.startsWith("ar") ? t("toggle_ar") : t("toggle_en");

  const pickLanguage = () => {
    Alert.alert(t("profile_language"), undefined, [
      {
        text: t("toggle_en"),
        onPress: () => void setAppLanguage("en"),
      },
      {
        text: t("toggle_ar"),
        onPress: () => void setAppLanguage("ar"),
      },
      { text: t("common_cancel"), style: "cancel" },
    ]);
  };

  const logout = () => {
    signOut();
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
          <Text style={styles.heroPhone}>{t("profile_phone_placeholder")}</Text>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={16} color="#CA8A04" />
            <Text style={styles.ratingText}>4.8 · {t("profile_rating")}</Text>
          </View>
          <Text style={styles.heroHint}>{t("profile_header_hint")}</Text>
        </View>

        <Text style={styles.sectionTitle}>{t("profile_section_places")}</Text>
        <View style={styles.card}>
          <ProfileRow
            icon="home-outline"
            label={t("profile_home")}
            onPress={() => stubAlert(t)}
          />
          <ProfileRow
            icon="briefcase-outline"
            label={t("profile_work")}
            onPress={() => stubAlert(t)}
          />
        </View>

        <Text style={styles.sectionTitle}>{t("profile_section_account")}</Text>
        <View style={styles.card}>
          <ProfileRow
            icon="person-outline"
            label={t("profile_edit")}
            onPress={() => stubAlert(t)}
          />
        </View>

        <Text style={styles.sectionTitle}>{t("profile_section_payments")}</Text>
        <View style={styles.card}>
          <ProfileRow
            icon="wallet-outline"
            label={t("profile_wallet")}
            value={t("profile_wallet_balance_stub")}
            onPress={() => stubAlert(t)}
          />
          <ProfileRow
            icon="card-outline"
            label={t("profile_payment_methods")}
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
          <ProfileRow
            icon="notifications-outline"
            label={t("profile_notifications")}
            onPress={() => stubAlert(t)}
          />
        </View>

        <Text style={styles.sectionTitle}>{t("profile_section_support")}</Text>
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

        <Text style={styles.sectionTitle}>{t("profile_section_legal")}</Text>
        <View style={styles.card}>
          <ProfileRow
            icon="document-text-outline"
            label={t("profile_terms")}
            onPress={() => stubAlert(t)}
          />
          <ProfileRow
            icon="shield-checkmark-outline"
            label={t("profile_privacy")}
            onPress={() => stubAlert(t)}
          />
        </View>

        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [styles.signOut, pressed && styles.signOutPressed]}
          onPress={logout}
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
  heroPhone: {
    fontSize: 15,
    color: theme.textMuted,
    marginTop: 4,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.text,
    marginStart: 6,
  },
  heroHint: {
    fontSize: 12,
    color: theme.textMuted,
    textAlign: "center",
    marginTop: 10,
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
