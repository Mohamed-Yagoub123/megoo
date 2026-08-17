import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "megoo.driver.auth.v1";

export type AuthSession = {
  token: string;
  phone: string | null;
  isGuest: boolean;
};

type SignInInput = {
  token: string;
  phone?: string | null;
  isGuest?: boolean;
};

type AuthContextValue = {
  isReady: boolean;
  isSignedIn: boolean;
  token: string | null;
  phone: string | null;
  isGuest: boolean;
  signIn: (input: SignInInput) => Promise<void>;
  signInAsGuest: () => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

async function loadSession(): Promise<AuthSession | null> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AuthSession>;
    if (!parsed || typeof parsed.token !== "string" || !parsed.token) return null;
    return {
      token: parsed.token,
      phone: typeof parsed.phone === "string" ? parsed.phone : null,
      isGuest: Boolean(parsed.isGuest),
    };
  } catch {
    return null;
  }
}

async function saveSession(session: AuthSession): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

async function clearSession(): Promise<void> {
  await AsyncStorage.removeItem(STORAGE_KEY);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const [session, setSession] = useState<AuthSession | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const stored = await loadSession();
      if (!cancelled) {
        setSession(stored);
        setIsReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const signIn = useCallback(async (input: SignInInput) => {
    const next: AuthSession = {
      token: input.token,
      phone: input.phone?.trim() || null,
      isGuest: Boolean(input.isGuest),
    };
    await saveSession(next);
    setSession(next);
  }, []);

  const signInAsGuest = useCallback(async () => {
    await signIn({
      token: `guest-driver-${Date.now()}`,
      phone: null,
      isGuest: true,
    });
  }, [signIn]);

  const signOut = useCallback(async () => {
    await clearSession();
    setSession(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      isReady,
      isSignedIn: Boolean(session?.token),
      token: session?.token ?? null,
      phone: session?.phone ?? null,
      isGuest: Boolean(session?.isGuest),
      signIn,
      signInAsGuest,
      signOut,
    }),
    [isReady, session, signIn, signInAsGuest, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
