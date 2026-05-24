export type RootStackParamList = {
  Main: undefined;
  SupportChat: undefined;
  DynamicPricing: undefined;
};

export type DriverHomeStackParamList = {
  DriverHome: undefined;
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
