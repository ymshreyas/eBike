import React, { createContext, useContext, useEffect, useState } from "react";
import {
    Profile,
    clearProfile,
    getProfile,
    saveProfile,
} from "../storage/profile";
import { darkTheme, lightTheme } from "../theme/color";
import { apiFetch } from "../api/client";
import { useAuth } from "./AuthContext";

type ThemeMode = "dark" | "light";

type AppContextType = {
  themeMode: ThemeMode;
  theme: typeof darkTheme;
  toggleTheme: () => void;

  profile: Profile | null;
  setProfileAndSave: (p: Profile) => Promise<void>;
  loadingProfile: boolean;

  logout: () => Promise<void>;
};

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const { token, isAuthed } = useAuth();
  const [themeMode, setThemeMode] = useState<ThemeMode>("dark");
  const theme = themeMode === "dark" ? darkTheme : lightTheme;

  const [profile, setProfile] = useState<Profile | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);

  useEffect(() => {
    (async () => {
      const p = await getProfile();
      setProfile(p);
      setLoadingProfile(false);
    })();
  }, []);

  // If logged in, prefer server profile (but keep local fallback).
  useEffect(() => {
    (async () => {
      if (!isAuthed || !token) return;
      try {
        const res = await apiFetch<{ profile: Profile | null }>("/me/profile", {
          token,
        });
        if (res.profile) {
          setProfile(res.profile);
          await saveProfile(res.profile);
        }
      } catch {
        // ignore - offline or server unavailable
      }
    })();
  }, [isAuthed, token]);

  function toggleTheme() {
    setThemeMode((prev) => (prev === "dark" ? "light" : "dark"));
  }

  async function setProfileAndSave(p: Profile) {
    setProfile(p);
    await saveProfile(p);

    if (isAuthed && token) {
      try {
        await apiFetch<{ ok: true }>("/me/profile", {
          method: "PUT",
          token,
          body: p,
        });
      } catch {
        // ignore - we'll retry next time user saves / next launch
      }
    }
  }

  async function logout() {
    await clearProfile();
    setProfile(null);
  }

  return (
    <AppContext.Provider
      value={{
        themeMode,
        theme,
        toggleTheme,
        profile,
        setProfileAndSave,
        loadingProfile,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
