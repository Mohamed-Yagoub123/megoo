import * as SplashScreen from "expo-splash-screen";
import { DefaultTheme, NavigationContainer } from "@react-navigation/native";
import * as React from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { I18nManager, StyleSheet } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { loadStoredLanguage } from "./i18n/config";
import { AuthProvider } from "./src/context/AuthContext";
import { RootNavigator } from "./src/navigation/RootNavigator";

void SplashScreen.preventAutoHideAsync();

export default function App() {
  const [i18nReady, setI18nReady] = React.useState(false);

  React.useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        await loadStoredLanguage();
      } finally {
        if (!cancelled) {
          setI18nReady(true);
          await SplashScreen.hideAsync().catch(() => undefined);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const navigationTheme = React.useMemo(
    () => ({
      ...DefaultTheme,
      colors: { ...DefaultTheme.colors, background: "#F4F7FB", primary: "#1E3A5F" },
    }),
    [],
  );

  const navDirection = I18nManager.isRTL ? "rtl" : "ltr";

  if (!i18nReady) {
    return null;
  }

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <AuthProvider>
          <NavigationContainer theme={navigationTheme} direction={navDirection}>
            <RootNavigator />
          </NavigationContainer>
        </AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
