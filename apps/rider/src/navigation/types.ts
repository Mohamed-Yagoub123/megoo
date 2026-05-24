import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

export type RootStackParamList = {
  Welcome: undefined;
  Phone: undefined;
  Otp: { phone: string };
  Main: undefined;
  SupportChat: undefined;
};

export type HomeStackParamList = {
  RideHome: undefined;
  BidBoard: {
    pickup: string;
    dropoff: string;
    proposedFare: string;
    tripId: string;
  };
  TripRoute: {
    tripId: string;
    pickupLabel: string;
    dropoffLabel: string;
    city: string;
    fareSdg: number;
    distanceKm?: number;
    estimatedTripMinutes?: number;
  };
};

export type RootNav = NativeStackNavigationProp<RootStackParamList>;
