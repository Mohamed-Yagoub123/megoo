/* eslint-env node */
/**
 * Merges app.json with Google Maps keys from env (Expo loads .env when present).
 * Create apps/driver/.env with: GOOGLE_MAPS_API_KEY=your_key
 */
const { expo } = require("./app.json");

const mapsKey = process.env.GOOGLE_MAPS_API_KEY || "";

module.exports = {
  expo: {
    ...expo,
    plugins: [
      ...(expo.plugins || []),
      [
        "expo-location",
        {
          locationWhenInUsePermission:
            "Allow Megoo Driver to use your location to show you on the map and match nearby rides.",
        },
      ],
    ],
    android: {
      ...expo.android,
      config: {
        ...(expo.android && expo.android.config),
        googleMaps: {
          apiKey: mapsKey,
        },
      },
    },
    ios: {
      ...expo.ios,
      config: {
        ...(expo.ios && expo.ios.config),
        googleMapsApiKey: mapsKey,
      },
    },
  },
};
