import { createNativeStackNavigator } from "@react-navigation/native-stack";
import * as React from "react";

import { OtpScreen } from "../screens/auth/OtpScreen";
import { PhoneScreen } from "../screens/auth/PhoneScreen";
import { WelcomeScreen } from "../screens/WelcomeScreen";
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
  const { token } = useAuth();

  return (
    <Stack.Navigator
      key={token ? "signed-in" : "signed-out"}
      initialRouteName={token ? "Main" : "Welcome"}
      screenOptions={{ headerShown: false }}
    >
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
    </Stack.Navigator>
  );
}
