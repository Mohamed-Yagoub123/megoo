import { useNavigation, useRoute } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RouteProp } from "@react-navigation/native";
import * as React from "react";
import { useTranslation } from "react-i18next";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { PrimaryButton } from "../../components/ui/PrimaryButton";
import { useAuth } from "../../context/AuthContext";
import type { RootStackParamList } from "../../navigation/types";
import { theme } from "../../theme";
import { isValidOtp } from "../../utils/phone";

export function OtpScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, "Otp">>();
  const { signIn } = useAuth();
  const [code, setCode] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);

  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: t("auth_otp_title"),
      headerBackTitle: t("common_back"),
    });
  }, [navigation, t]);

  const verify = async () => {
    const trimmed = code.trim();
    if (!isValidOtp(trimmed)) {
      setError(t("auth_otp_invalid"));
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await signIn({
        token: `driver-${route.params.phone}-${trimmed}`,
        phone: route.params.phone,
        isGuest: false,
      });
    } catch {
      setError(t("auth_sign_in_failed"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.inner}>
        <Text style={styles.heading}>{t("auth_otp_label")}</Text>
        <Text style={styles.sent}>
          {t("auth_otp_sent")} <Text style={styles.phone}>{route.params.phone}</Text>
        </Text>
        <TextInput
          value={code}
          onChangeText={(v) => {
            setCode(v.replace(/[^\d]/g, ""));
            if (error) setError(null);
          }}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          maxLength={8}
          placeholder="••••"
          placeholderTextColor={theme.textMuted}
          style={[styles.input, error ? styles.inputError : null]}
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <PrimaryButton
          label={t("auth_verify")}
          onPress={() => void verify()}
          loading={busy}
          style={styles.btn}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: theme.surface },
  inner: {
    flex: 1,
    padding: theme.space.lg,
    paddingTop: 32,
  },
  heading: {
    fontSize: 24,
    fontWeight: "800",
    color: theme.text,
    marginBottom: 8,
    letterSpacing: -0.3,
  },
  sent: {
    fontSize: 14,
    color: theme.textMuted,
    marginBottom: 24,
    lineHeight: 20,
  },
  phone: {
    fontWeight: "700",
    color: theme.text,
  },
  input: {
    borderWidth: 1.5,
    borderColor: theme.border,
    borderRadius: theme.radiusMd,
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === "ios" ? 16 : 14,
    fontSize: 26,
    letterSpacing: 10,
    color: theme.text,
    backgroundColor: theme.surfaceElevated,
    textAlign: "center",
    ...theme.shadow.soft,
  },
  inputError: {
    borderColor: theme.danger,
  },
  error: {
    marginTop: 8,
    color: theme.danger,
    fontSize: 13,
    fontWeight: "600",
    textAlign: "center",
  },
  btn: {
    marginTop: 28,
  },
});
