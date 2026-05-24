import { useNavigation, useRoute } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RouteProp } from "@react-navigation/native";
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

import { useAuth } from "../../context/AuthContext";
import type { RootStackParamList } from "../../navigation/types";
import { theme } from "../../theme";

export function OtpScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, "Otp">>();
  const { signIn } = useAuth();
  const [code, setCode] = React.useState("");

  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: t("auth_otp_title"),
      headerBackTitle: t("common_back"),
    });
  }, [navigation, t]);

  const verify = () => {
    if (code.trim().length < 4) return;
    signIn(`jwt-${route.params.phone}-${code}`);
    navigation.reset({ index: 0, routes: [{ name: "Main" }] });
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.inner}>
        <Text style={styles.sent}>
          {t("auth_otp_sent")} <Text style={styles.phone}>{route.params.phone}</Text>
        </Text>
        <Text style={styles.label}>{t("auth_otp_label")}</Text>
        <TextInput
          value={code}
          onChangeText={setCode}
          keyboardType="number-pad"
          maxLength={8}
          placeholder="••••••"
          placeholderTextColor={theme.textMuted}
          style={styles.input}
        />
        <Pressable style={({ pressed }) => [styles.btn, pressed && styles.pressed]} onPress={verify}>
          <Text style={styles.btnText}>{t("auth_verify")}</Text>
        </Pressable>
        <Text style={styles.stub}>{t("auth_otp_stub")}</Text>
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
  sent: {
    fontSize: 14,
    color: theme.textMuted,
    marginBottom: 20,
    lineHeight: 20,
  },
  phone: {
    fontWeight: "700",
    color: theme.text,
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
    fontSize: 22,
    letterSpacing: 8,
    color: theme.text,
    backgroundColor: theme.white,
    textAlign: "center",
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
  stub: {
    marginTop: 16,
    fontSize: 12,
    color: theme.textMuted,
    fontStyle: "italic",
  },
  pressed: { opacity: 0.9 },
});
