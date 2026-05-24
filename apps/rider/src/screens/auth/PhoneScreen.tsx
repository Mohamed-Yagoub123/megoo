import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import * as React from "react";
import { useTranslation } from "react-i18next";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import type { RootStackParamList } from "../../navigation/types";
import { theme } from "../../theme";

export function PhoneScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [phone, setPhone] = React.useState("+249");

  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: t("auth_phone_title"),
      headerBackTitle: t("common_back"),
    });
  }, [navigation, t]);

  const submit = () => {
    const trimmed = phone.trim();
    if (trimmed.length < 8) return;
    navigation.navigate("Otp", { phone: trimmed });
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.inner}>
        <Text style={styles.label}>{t("auth_phone_label")}</Text>
        <TextInput
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          autoComplete="tel"
          placeholder={t("auth_phone_placeholder")}
          placeholderTextColor={theme.textMuted}
          style={styles.input}
        />
        <Text style={styles.hint}>{t("auth_phone_hint")}</Text>
        <Pressable style={({ pressed }) => [styles.btn, pressed && styles.pressed]} onPress={submit}>
          <Text style={styles.btnText}>{t("auth_send_code")}</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: theme.surface },
  inner: {
    flex: 1,
    padding: 24,
    paddingTop: 28,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.text,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === "ios" ? 14 : 12,
    fontSize: 17,
    color: theme.text,
    backgroundColor: theme.white,
  },
  hint: {
    marginTop: 10,
    fontSize: 13,
    color: theme.textMuted,
    lineHeight: 18,
  },
  btn: {
    marginTop: 28,
    backgroundColor: theme.primary,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  btnText: {
    color: theme.white,
    fontSize: 16,
    fontWeight: "700",
  },
  pressed: { opacity: 0.9 },
});
