import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import * as React from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { MEGOO_API_BASE } from "../../config/api";
import { theme } from "../../theme";

const CLIENT_KEY = "megoo:support:clientId";
const ROLE = "rider" as const;

type Msg = { id: string; from: "user" | "admin"; text: string; createdAt: string };

export function SupportChatScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [clientId, setClientId] = React.useState<string | null>(null);
  const [convId, setConvId] = React.useState<string | null>(null);
  const [messages, setMessages] = React.useState<Msg[]>([]);
  const [text, setText] = React.useState("");
  const [loading, setLoading] = React.useState(true);
  const [err, setErr] = React.useState<string | null>(null);

  React.useLayoutEffect(() => {
    navigation.setOptions({ title: t("support_chat_title") });
  }, [navigation, t]);

  React.useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        let id = await AsyncStorage.getItem(CLIENT_KEY);
        if (!id) {
          id = [...Array(32)].map(() => Math.floor(Math.random() * 16).toString(16)).join("");
          await AsyncStorage.setItem(CLIENT_KEY, id);
        }
        if (cancelled) return;
        setClientId(id);
        const res = await fetch(`${MEGOO_API_BASE}/v1/support/bootstrap`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ role: ROLE, clientId: id }),
        });
        if (!res.ok) throw new Error(`bootstrap ${res.status}`);
        const j = (await res.json()) as { conversationId: string };
        if (!cancelled) setConvId(j.conversationId);
      } catch (e) {
        if (__DEV__) {
          console.warn("[megoo support bootstrap]", MEGOO_API_BASE, e);
        }
        if (!cancelled) setErr(t("support_chat_error"));
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [t]);

  const loadMessages = React.useCallback(async () => {
    if (!convId || !clientId) return;
    try {
      const res = await fetch(
        `${MEGOO_API_BASE}/v1/support/conversations/${convId}/messages?clientId=${encodeURIComponent(clientId)}`,
      );
      if (!res.ok) return;
      const j = (await res.json()) as { messages: Msg[] };
      setMessages(j.messages);
      setErr(null);
    } catch {
      /* poll fail — ignore */
    }
  }, [convId, clientId]);

  React.useEffect(() => {
    if (!convId) return;
    void loadMessages();
    const id = setInterval(() => void loadMessages(), 3000);
    return () => clearInterval(id);
  }, [convId, loadMessages]);

  const send = async () => {
    const b = text.trim();
    if (!b || !convId || !clientId) return;
    setText("");
    try {
      const res = await fetch(`${MEGOO_API_BASE}/v1/support/conversations/${convId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ from: "user", text: b, clientId }),
      });
      if (res.ok) void loadMessages();
      else setErr(t("support_chat_error"));
    } catch {
      setErr(t("support_chat_error"));
    }
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={theme.primary} />
        <Text style={styles.hint}>{t("support_chat_loading")}</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={insets.top + 56}
    >
      <FlatList
        data={messages}
        keyExtractor={(m) => m.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>{t("support_chat_empty")}</Text>}
        renderItem={({ item }) => {
          const admin = item.from === "admin";
          return (
            <View
              style={[styles.bubble, admin ? styles.bubbleAdmin : styles.bubbleUser]}
            >
              <Text style={[styles.msgText, admin ? styles.msgTextAdmin : styles.msgTextUser]}>
                {item.text}
              </Text>
              <Text style={[styles.time, admin ? styles.timeAdmin : styles.timeUser]}>
                {new Date(item.createdAt).toLocaleString()}
              </Text>
            </View>
          );
        }}
      />
      {err ? <Text style={styles.errBanner}>{err}</Text> : null}
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder={t("support_chat_placeholder")}
          placeholderTextColor={theme.textMuted}
          multiline
        />
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [styles.send, pressed && styles.sendPressed]}
          onPress={() => void send()}
        >
          <Text style={styles.sendText}>{t("support_chat_send")}</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: theme.surface },
  centered: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: theme.surface },
  hint: { marginTop: 12, color: theme.textMuted, fontSize: 14 },
  list: { padding: 16, paddingBottom: 8 },
  empty: { textAlign: "center", color: theme.textMuted, marginTop: 24 },
  bubble: { maxWidth: "88%", padding: 12, borderRadius: 12, marginBottom: 10 },
  bubbleUser: { alignSelf: "flex-end", backgroundColor: theme.primary },
  bubbleAdmin: {
    alignSelf: "flex-start",
    backgroundColor: theme.white,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  msgText: { fontSize: 16, lineHeight: 22 },
  msgTextUser: { color: theme.white },
  msgTextAdmin: { color: theme.text },
  time: { fontSize: 11, marginTop: 6 },
  timeUser: { color: "rgba(255,255,255,0.85)" },
  timeAdmin: { color: theme.textMuted },
  errBanner: { color: theme.danger, paddingHorizontal: 16, fontSize: 13 },
  footer: { paddingHorizontal: 16, paddingTop: 8, gap: 10, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: "#E2E8F0", backgroundColor: theme.white },
  input: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: theme.text,
    minHeight: 44,
    maxHeight: 120,
  },
  send: {
    backgroundColor: theme.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  sendPressed: { opacity: 0.9 },
  sendText: { color: theme.white, fontSize: 16, fontWeight: "700" },
});
