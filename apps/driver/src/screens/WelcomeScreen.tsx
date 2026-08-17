import { StatusBar } from "expo-status-bar";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { PrimaryButton } from "../components/ui/PrimaryButton";
import { useAuth } from "../context/AuthContext";
import type { RootStackParamList } from "../navigation/types";
import { setAppLanguage } from "../../i18n/config";
import { theme } from "../theme";

export function WelcomeScreen() {
  const { t, i18n } = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { signInAsGuest } = useAuth();
  const [busy, setBusy] = React.useState(false);
  const isAr = i18n.language.startsWith("ar");

  const goGuest = React.useCallback(async () => {
    if (busy) return;
    setBusy(true);
    try {
      await signInAsGuest();
    } finally {
      setBusy(false);
    }
  }, [busy, signInAsGuest]);

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <View style={styles.glowTop} />
      <View style={styles.glowBottom} />
      <View style={styles.ring} />

      <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
        <View style={styles.topBar}>
          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [styles.langChip, pressed && styles.pressed]}
            onPress={() => void setAppLanguage(isAr ? "en" : "ar")}
          >
            <Text style={styles.langChipText}>{isAr ? t("toggle_en") : t("toggle_ar")}</Text>
          </Pressable>
        </View>

        <View style={styles.hero}>
          <View style={styles.mark}>
            <Text style={styles.markLetter}>M</Text>
          </View>
          <Text style={styles.brand}>Megoo</Text>
          <Text style={styles.sub}>{t("tagline")}</Text>
        </View>

        <View style={styles.actions}>
          <PrimaryButton
            label={t("welcome_continue")}
            variant="secondary"
            onPress={() => navigation.navigate("Phone")}
            style={styles.primaryCta}
            disabled={busy}
          />
          <PrimaryButton
            label={t("welcome_skip")}
            variant="ghost"
            loading={busy}
            onPress={() => void goGuest()}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.primaryDeep,
  },
  glowTop: {
    position: "absolute",
    top: -80,
    end: -40,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  glowBottom: {
    position: "absolute",
    bottom: 40,
    start: -90,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  ring: {
    position: "absolute",
    top: "28%",
    alignSelf: "center",
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  safe: {
    flex: 1,
    paddingHorizontal: theme.space.lg,
  },
  topBar: {
    alignItems: "flex-end",
    paddingTop: theme.space.sm,
  },
  langChip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: theme.radiusXl,
    borderWidth: 1,
    borderColor: theme.borderLight,
    backgroundColor: "rgba(255,255,255,0.06)",
  },
  langChipText: {
    color: theme.white,
    fontSize: 14,
    fontWeight: "600",
  },
  hero: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 24,
  },
  mark: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: theme.white,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
    ...theme.shadow.card,
  },
  markLetter: {
    color: theme.primary,
    fontSize: 34,
    fontWeight: "800",
  },
  brand: {
    color: theme.white,
    fontSize: 44,
    fontWeight: "800",
    letterSpacing: 0.5,
    marginBottom: 14,
  },
  sub: {
    color: theme.muted,
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
    maxWidth: 320,
    paddingHorizontal: 8,
  },
  actions: {
    paddingBottom: theme.space.md,
    gap: 4,
  },
  primaryCta: {
    alignSelf: "stretch",
    marginBottom: 4,
  },
  pressed: { opacity: 0.88 },
});
