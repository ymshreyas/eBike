import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiFetch } from "../api/client";
import { clearToken, getToken, saveToken } from "../storage/auth";
import type { Profile } from "../storage/profile";

type AuthUser = { id: number; username: string; email: string };

type RegisterPayload = {
  username: string;
  email: string;
  password: string;
} & Profile;

type AuthContextType = {
  loading: boolean;
  token: string | null;
  user: AuthUser | null;
  isAuthed: boolean;
  register: (payload: RegisterPayload) => Promise<void>;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    (async () => {
      const t = await getToken();
      if (!t) {
        setToken(null);
        setUser(null);
        setLoading(false);
        return;
      }

      setToken(t);
      try {
        const me = await apiFetch<{ user: AuthUser }>("/me", { token: t });
        setUser(me.user);
      } catch {
        await clearToken();
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  async function register(payload: RegisterPayload) {
    const res = await apiFetch<{ token: string; user: AuthUser }>("/auth/register", {
      method: "POST",
      body: payload,
    });
    setToken(res.token);
    setUser(res.user);
    await saveToken(res.token);
  }

  async function login(username: string, password: string) {
    const res = await apiFetch<{ token: string; user: AuthUser }>("/auth/login", {
      method: "POST",
      body: { username, password },
    });
    setToken(res.token);
    setUser(res.user);
    await saveToken(res.token);
  }

  async function logout() {
    await clearToken();
    setToken(null);
    setUser(null);
  }

  const value = useMemo(
    () => ({
      loading,
      token,
      user,
      isAuthed: Boolean(token && user),
      register,
      login,
      logout,
    }),
    [loading, token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

