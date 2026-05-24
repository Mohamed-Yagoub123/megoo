import { createNativeStackNavigator } from "@react-navigation/native-stack";
import * as React from "react";

import { DynamicPricingScreen } from "../screens/education/DynamicPricingScreen";
import { SupportChatScreen } from "../screens/support/SupportChatScreen";
import { theme } from "../theme";
import { MainTabNavigator } from "./MainTabNavigator";
import type { RootStackParamList } from "./types";

const Stack = createNativeStackNavigator<RootStackParamList>();

const authHeader = {
  headerStyle: { backgroundColor: theme.primary },
  headerTintColor: theme.white,
  headerTitleStyle: { fontWeight: "600" as const },
};

export function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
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
    </Stack.Navigator>
  );
}
