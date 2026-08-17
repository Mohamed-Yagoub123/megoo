import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";
import * as React from "react";

import { BidBoardScreen } from "../screens/main/BidBoardScreen";
import { ProfileScreen } from "../screens/main/ProfileScreen";
import { RideHomeScreen } from "../screens/main/RideHomeScreen";
import { TripRouteMapScreen } from "../screens/main/TripRouteMapScreen";
import { TripsScreen } from "../screens/main/TripsScreen";
import type { HomeStackParamList } from "./types";
import { theme } from "../theme";

const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();

function HomeStackNavigator() {
  return (
    <HomeStack.Navigator>
      <HomeStack.Screen name="RideHome" component={RideHomeScreen} options={{ headerShown: false }} />
      <HomeStack.Screen
        name="BidBoard"
        component={BidBoardScreen}
        options={{
          headerShown: true,
          headerStyle: { backgroundColor: theme.primary },
          headerTintColor: theme.white,
          headerTitleStyle: { fontWeight: "600" },
        }}
      />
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
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "700",
          marginBottom: 2,
        },
        tabBarStyle: {
          borderTopColor: theme.borderSubtle,
          backgroundColor: theme.surfaceElevated,
          paddingTop: 6,
          height: 60,
          ...theme.shadow.soft,
        },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{
          title: t("tab_home"),
          tabBarIcon: ({ color, size }) => <Ionicons name="map" color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="TripsTab"
        component={TripsScreen}
        options={{
          title: t("tab_trips"),
          tabBarIcon: ({ color, size }) => <Ionicons name="time-outline" color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          title: t("tab_profile"),
          tabBarIcon: ({ color, size }) => <Ionicons name="person-outline" color={color} size={size} />,
        }}
      />
    </Tab.Navigator>
  );
}
