import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useAuth } from "../context/AuthContext";
import type { RootStackParamList } from "../navigation/types";
import { setAppLanguage } from "../../i18n/config";
import { theme } from "../theme";

export function WelcomeScreen() {
  const { t, i18n } = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { signIn } = useAuth();
  const isAr = i18n.language.startsWith("ar");

  const goMain = React.useCallback(() => {
    signIn();
    navigation.reset({ index: 0, routes: [{ name: "Main" }] });
  }, [navigation, signIn]);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Text style={styles.title}>{t("title")}</Text>
      <Text style={styles.sub}>{t("tagline")}</Text>

      <Pressable style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]} onPress={() => navigation.navigate("Phone")}>
        <Text style={styles.primaryBtnText}>{t("welcome_continue")}</Text>
      </Pressable>

      <Pressable style={({ pressed }) => [styles.secondaryBtn, pressed && styles.pressed]} onPress={goMain}>
        <Text style={styles.secondaryBtnText}>{t("welcome_skip")}</Text>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => [styles.toggle, pressed && styles.pressed]}
        onPress={() => void setAppLanguage(isAr ? "en" : "ar")}
      >
        <Text style={styles.toggleText}>{isAr ? t("toggle_en") : t("toggle_ar")}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.primary,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  title: {
    color: theme.white,
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 8,
    textAlign: "center",
  },
  sub: {
    color: theme.muted,
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 32,
  },
  primaryBtn: {
    alignSelf: "stretch",
    backgroundColor: theme.white,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 12,
    maxWidth: 400,
  },
  primaryBtnText: {
    color: theme.primary,
    fontSize: 16,
    fontWeight: "700",
  },
  secondaryBtn: {
    alignSelf: "stretch",
    paddingVertical: 12,
    alignItems: "center",
    marginBottom: 28,
  },
  secondaryBtnText: {
    color: theme.muted,
    fontSize: 15,
    fontWeight: "600",
    textDecorationLine: "underline",
  },
  toggle: {
    marginTop: "auto",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: theme.borderLight,
    borderRadius: 8,
  },
  toggleText: {
    color: theme.white,
    fontSize: 15,
    fontWeight: "600",
  },
  pressed: { opacity: 0.88 },
});
