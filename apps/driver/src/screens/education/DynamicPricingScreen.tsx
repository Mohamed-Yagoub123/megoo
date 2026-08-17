import { useNavigation } from "@react-navigation/native";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { theme } from "../../theme";
import { NORMAL_SDG_PER_KM } from "../../constants/demoPricing";

export function DynamicPricingScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation();

  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: t("dp_screen_title"),
    });
  }, [navigation, t]);

  return (
    <SafeAreaView style={styles.safe} edges={["bottom"]}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={styles.intro}>{t("dp_intro")}</Text>
        <Text style={styles.baseline}>{t("dp_normal_baseline", { rate: NORMAL_SDG_PER_KM })}</Text>

        <View style={styles.card}>
          <Text style={styles.h2}>{t("dp_surge_title")}</Text>
          <Text style={styles.p}>{t("dp_surge_mechanism")}</Text>
          <Text style={styles.bullet}>{t("dp_surge_multiplier")}</Text>
          <Text style={styles.p}>{t("dp_surge_objective")}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.h2}>{t("dp_factors_title")}</Text>
          <Text style={styles.p}>{t("dp_factors_intro")}</Text>
          <Text style={styles.bullet}>{t("dp_factor_weather")}</Text>
          <Text style={styles.bullet}>{t("dp_factor_events")}</Text>
          <Text style={styles.bullet}>{t("dp_factor_traffic")}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.h2}>{t("dp_benefit_title")}</Text>
          <Text style={styles.p}>{t("dp_benefit_smart")}</Text>
          <Text style={styles.bullet}>{t("dp_benefit_heatmap")}</Text>
          <Text style={styles.bullet}>{t("dp_benefit_deadzone")}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.h2}>{t("dp_risk_title")}</Text>
          <Text style={styles.bullet}>{t("dp_risk_fuel")}</Text>
          <Text style={styles.bullet}>{t("dp_risk_substitution")}</Text>
        </View>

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
    paddingBottom: 32,
    paddingTop: 8,
  },
  intro: {
    fontSize: 15,
    lineHeight: 23,
    color: theme.text,
    marginBottom: 18,
    fontWeight: "500",
  },
  baseline: {
    fontSize: 14,
    lineHeight: 21,
    color: theme.primary,
    marginBottom: 18,
    fontWeight: "600",
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: theme.primarySoft,
    borderRadius: theme.radiusMd,
    borderWidth: 1,
    borderColor: "rgba(30, 58, 95, 0.15)",
  },
  card: {
    backgroundColor: theme.surfaceElevated,
    borderRadius: theme.radiusMd,
    borderWidth: 1,
    borderColor: theme.borderSubtle,
    padding: 16,
    marginBottom: 14,
    ...theme.shadow.soft,
  },
  h2: {
    fontSize: 17,
    fontWeight: "800",
    color: theme.primary,
    marginBottom: 10,
  },
  p: {
    fontSize: 14,
    lineHeight: 22,
    color: theme.text,
    marginBottom: 10,
  },
  bullet: {
    fontSize: 14,
    lineHeight: 22,
    color: theme.text,
    marginBottom: 10,
    paddingStart: 4,
  },
});
