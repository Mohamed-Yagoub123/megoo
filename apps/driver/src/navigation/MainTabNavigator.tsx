import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";
import * as React from "react";

import { DriverHomeScreen } from "../screens/main/DriverHomeScreen";
import { DriverProfileScreen } from "../screens/main/DriverProfileScreen";
import { EarningsScreen } from "../screens/main/EarningsScreen";
import { InboxScreen } from "../screens/main/InboxScreen";
import { TripRouteMapScreen } from "../screens/main/TripRouteMapScreen";
import type { DriverHomeStackParamList } from "./types";
import { theme } from "../theme";

const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator<DriverHomeStackParamList>();

function DriverHomeStackNavigator() {
  return (
    <HomeStack.Navigator>
      <HomeStack.Screen name="DriverHome" component={DriverHomeScreen} options={{ headerShown: false }} />
      <HomeStack.Screen
        name="TripRoute"
        component={TripRouteMapScreen}
        options={{
          headerShown: true,
          headerStyle: { backgroundColor: theme.primary },
          headerTintColor: theme.white,
          headerTitleStyle: { fontWeight: "600" },
        }}
      />
    </HomeStack.Navigator>
  );
}

export function MainTabNavigator() {
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.textMuted,
        tabBarStyle: {
          borderTopColor: "#E2E8F0",
          paddingTop: 4,
        },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={DriverHomeStackNavigator}
        options={{
          title: t("tab_home"),
          tabBarIcon: ({ color, size }) => <Ionicons name="navigate" color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="EarningsTab"
        component={EarningsScreen}
        options={{
          title: t("tab_earnings"),
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cash-outline" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="InboxTab"
        component={InboxScreen}
        options={{
          title: t("tab_inbox"),
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="chatbubbles-outline" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={DriverProfileScreen}
        options={{
          title: t("tab_profile"),
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
