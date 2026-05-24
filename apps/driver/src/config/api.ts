import Constants from "expo-constants";
import { Platform } from "react-native";

const API_PORT = 3000;

function stripTrailingSlash(url: string): string {
  return url.replace(/\/$/, "");
}

/** `host:port` from Expo → hostname only. */
function hostFromHostOrUri(raw: string | undefined): string | null {
  if (!raw || typeof raw !== "string") return null;
  const host = raw.split(":")[0]?.trim();
  if (!host) return null;
  if (host === "localhost" || host === "127.0.0.1") return null;
  return host;
}

/** Tunnel URLs reach Metro, not `services/api` on port 3000 — don't use as API host. */
function isTunnelPackagerHost(host: string): boolean {
  const h = host.toLowerCase();
  return h.includes("exp.direct") || h.includes("ngrok");
}

/**
 * In dev, same machine that serves Metro (LAN IP in Expo Go on a phone) also runs `services/api`.
 * When unset, we avoid `localhost` on device by deriving the host from Expo.
 */
function devApiHostFromExpo(): string | null {
  const fromExpoConfig = hostFromHostOrUri(Constants.expoConfig?.hostUri);
  if (fromExpoConfig && !isTunnelPackagerHost(fromExpoConfig)) return fromExpoConfig;

  const fromGo = hostFromHostOrUri(Constants.expoGoConfig?.debuggerHost);
  if (fromGo && !isTunnelPackagerHost(fromGo)) return fromGo;

  const legacy = Constants.manifest;
  if (legacy && typeof legacy === "object" && "debuggerHost" in legacy) {
    const dbg = (legacy as { debuggerHost?: string }).debuggerHost;
    const h = hostFromHostOrUri(dbg);
    if (h && !isTunnelPackagerHost(h)) return h;
  }

  return null;
}

/** In dev, `.env` often still has localhost — on a phone that points at the device, not your PC. */
function isDevLocalhostUrl(url: string): boolean {
  try {
    const u = new URL(url.startsWith("http") ? url : `http://${url}`);
    return u.hostname === "localhost" || u.hostname === "127.0.0.1";
  } catch {
    return false;
  }
}

export const MEGOO_API_BASE = (() => {
  const fromEnv = process.env.EXPO_PUBLIC_MEGOO_API_URL?.trim();
  if (fromEnv && (!__DEV__ || !isDevLocalhostUrl(fromEnv))) {
    return stripTrailingSlash(fromEnv);
  }

  if (__DEV__) {
    const lan = devApiHostFromExpo();
    if (lan) {
      return `http://${lan}:${API_PORT}`;
    }
    // Android emulator: localhost on device ≠ PC; 10.0.2.2 is the host loopback.
    if (Platform.OS === "android") {
      return `http://10.0.2.2:${API_PORT}`;
    }
    return `http://localhost:${API_PORT}`;
  }

  return `http://localhost:${API_PORT}`;
})();

if (__DEV__) {
  console.log("[Megoo] API base URL:", MEGOO_API_BASE);
}
