import { createNativeStackNavigator } from "@react-navigation/native-stack";
import * as React from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

import { OtpScreen } from "../screens/auth/OtpScreen";
import { PhoneScreen } from "../screens/auth/PhoneScreen";
import { WelcomeScreen } from "../screens/WelcomeScreen";
import { DynamicPricingScreen } from "../screens/education/DynamicPricingScreen";
import { SupportChatScreen } from "../screens/support/SupportChatScreen";
import { useAuth } from "../context/AuthContext";
import { MainTabNavigator } from "./MainTabNavigator";
import type { RootStackParamList } from "./types";
import { theme } from "../theme";

const Stack = createNativeStackNavigator<RootStackParamList>();

const authHeader = {
  headerStyle: { backgroundColor: theme.primary },
  headerTintColor: theme.white,
  headerTitleStyle: { fontWeight: "600" as const },
};

export function RootNavigator() {
  const { isReady, isSignedIn } = useAuth();

  if (!isReady) {
    return (
      <View style={styles.boot}>
        <ActivityIndicator color={theme.primary} size="large" />
      </View>
    );
  }

  return (
    <Stack.Navigator
      key={isSignedIn ? "signed-in" : "signed-out"}
      screenOptions={{ headerShown: false }}
    >
      {isSignedIn ? (
        <>
          <Stack.Screen name="Main" component={MainTabNavigator} />
          <Stack.Screen
            name="SupportChat"
            component={SupportChatScreen}
            options={{
              headerShown: true,
              title: "",
              ...authHeader,
            }}
          />
          <Stack.Screen
            name="DynamicPricing"
            component={DynamicPricingScreen}
            options={{
              headerShown: true,
              ...authHeader,
            }}
          />
        </>
      ) : (
        <>
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen
            name="Phone"
            component={PhoneScreen}
            options={{
              headerShown: true,
              title: "",
              ...authHeader,
            }}
          />
          <Stack.Screen
            name="Otp"
            component={OtpScreen}
            options={{
              headerShown: true,
              title: "",
              ...authHeader,
            }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  boot: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.surface,
  },
});
