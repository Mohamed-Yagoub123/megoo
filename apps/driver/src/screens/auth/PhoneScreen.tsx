import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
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
import type { RootStackParamList } from "../../navigation/types";
import { theme } from "../../theme";
import { isValidPhone, normalizePhone } from "../../utils/phone";

export function PhoneScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [phone, setPhone] = React.useState("+249");
  const [error, setError] = React.useState<string | null>(null);

  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: t("auth_phone_title"),
      headerBackTitle: t("common_back"),
    });
  }, [navigation, t]);

  const submit = () => {
    const normalized = normalizePhone(phone);
    if (!isValidPhone(normalized)) {
      setError(t("auth_phone_invalid"));
      return;
    }
    setError(null);
    setPhone(normalized);
    navigation.navigate("Otp", { phone: normalized });
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.inner}>
        <Text style={styles.heading}>{t("auth_phone_label")}</Text>
        <TextInput
          value={phone}
          onChangeText={(v) => {
            setPhone(v);
            if (error) setError(null);
          }}
          keyboardType="phone-pad"
          autoComplete="tel"
          textContentType="telephoneNumber"
          placeholder={t("auth_phone_placeholder")}
          placeholderTextColor={theme.textMuted}
          style={[styles.input, error ? styles.inputError : null]}
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <PrimaryButton label={t("auth_send_code")} onPress={submit} style={styles.btn} />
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
    marginBottom: 18,
    letterSpacing: -0.3,
  },
  input: {
    borderWidth: 1.5,
    borderColor: theme.border,
    borderRadius: theme.radiusMd,
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === "ios" ? 16 : 14,
    fontSize: 18,
    color: theme.text,
    backgroundColor: theme.surfaceElevated,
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
  },
  btn: {
    marginTop: 28,
  },
});
