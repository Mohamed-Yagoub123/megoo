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
  const { signOut, phone, isGuest } = useAuth();
  const [signingOut, setSigningOut] = React.useState(false);

  const openSupportChat = () => {
    navigation.getParent()?.navigate("SupportChat" as never);
  };

  const displayName = isGuest ? t("profile_guest_name") : t("profile_name_fallback");
  const initial = displayName.charAt(0).toUpperCase();
  const phoneLabel = isGuest ? t("profile_guest_phone") : phone || t("profile_phone_placeholder");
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
    Alert.alert(t("auth_sign_out_title"), t("auth_sign_out_body"), [
      { text: t("common_cancel"), style: "cancel" },
      {
        text: t("profile_sign_out"),
        style: "destructive",
        onPress: () => {
          setSigningOut(true);
          void signOut().finally(() => setSigningOut(false));
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.heroCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initial}</Text>
          </View>
          <Text style={styles.heroName}>{displayName}</Text>
          <Text style={styles.heroPhone}>{phoneLabel}</Text>
          {!isGuest ? (
            <View style={styles.ratingPill}>
              <Ionicons name="star" size={14} color={theme.rating} />
              <Text style={styles.ratingText}>4.8 · {t("profile_rating")}</Text>
            </View>
          ) : null}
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
          disabled={signingOut}
          style={({ pressed }) => [
            styles.signOut,
            (pressed || signingOut) && styles.signOutPressed,
          ]}
          onPress={logout}
        >
          <Text style={styles.signOutText}>
            {signingOut ? t("auth_signing_out") : t("profile_sign_out")}
          </Text>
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
    paddingHorizontal: theme.space.md,
    paddingBottom: 40,
  },
  heroCard: {
    alignItems: "center",
    marginBottom: 20,
    marginTop: 8,
    paddingVertical: 22,
    paddingHorizontal: 16,
    borderRadius: theme.radiusLg,
    backgroundColor: theme.primary,
    ...theme.shadow.card,
  },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: theme.white,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  avatarText: {
    color: theme.primary,
    fontSize: 34,
    fontWeight: "800",
  },
  heroName: {
    fontSize: 22,
    fontWeight: "800",
    color: theme.white,
  },
  heroPhone: {
    fontSize: 15,
    color: theme.muted,
    marginTop: 4,
  },
  ratingPill: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: theme.radiusXl,
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  ratingText: {
    fontSize: 13,
    fontWeight: "600",
    color: theme.white,
    marginStart: 6,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: theme.textMuted,
    marginBottom: 8,
    marginTop: 10,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  card: {
    backgroundColor: theme.surfaceElevated,
    borderRadius: theme.radiusMd,
    borderWidth: 1,
    borderColor: theme.borderSubtle,
    marginBottom: 8,
    overflow: "hidden",
    ...theme.shadow.soft,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.borderSubtle,
  },
  rowPressed: {
    backgroundColor: theme.primarySoft,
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
    paddingVertical: 15,
    borderRadius: theme.radiusMd,
    borderWidth: 1.5,
    borderColor: theme.danger,
    alignItems: "center",
    backgroundColor: theme.dangerSoft,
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
