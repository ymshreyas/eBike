import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useApp } from "../src/context/AppContext";

export default function Index() {
  const router = useRouter();
  const { theme, toggleTheme, themeMode, profile, loadingProfile } = useApp();

  const [activeMode, setActiveMode] = useState<"ECO" | "SPORT" | "TURBO">(
    "SPORT"
  );

  // Demo values (later replace with BLE)
  const [speed, setSpeed] = useState(23);
  const [battery, setBattery] = useState(67);
  const [range, setRange] = useState(23);
  const [totalKm, setTotalKm] = useState(8365.0);

  // First launch redirect to setup if profile missing
  useEffect(() => {
    if (!loadingProfile && !profile) {
      router.replace("/setup");
    }
  }, [loadingProfile, profile]);

  // Simulated refresh every 1 sec
  useEffect(() => {
    const timer = setInterval(() => {
      setSpeed((s) => (s >= 45 ? 18 : s + 1));
      setBattery((b) => (b <= 10 ? 67 : b - 1));
      setRange((r) => (r <= 5 ? 23 : r - 1));
      setTotalKm((k) => k + 0.01);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (loadingProfile) return null;

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      {/* Floating Top Bar */}
      <View
        style={[
          styles.topBar,
          {
            backgroundColor: theme.card,
            borderColor: theme.border,
          },
        ]}
      >
        <Pressable
          onPress={() => router.push("/profile")}
          style={styles.topIconBtn}
        >
          <Ionicons name="person-outline" size={24} color={theme.icon} />
        </Pressable>

        <View style={styles.divider} />

        <View style={styles.centerIconWrap}>
          <Ionicons name="flash" size={20} color={theme.accent} />
          <Text style={[styles.centerIconText, { color: theme.muted }]}>
            LIVE
          </Text>
        </View>

        <View style={styles.divider} />

        <Pressable
          onPress={() => router.push("/tracking")}
          style={styles.topIconBtn}
        >
          <Ionicons name="location-outline" size={24} color={theme.icon} />
        </Pressable>

        <View style={styles.divider} />

        <Pressable onPress={toggleTheme} style={styles.topIconBtn}>
          <Ionicons
            name={themeMode === "dark" ? "sunny-outline" : "moon-outline"}
            size={22}
            color={theme.icon}
          />
        </Pressable>
      </View>

      {/* Center */}
      <View style={styles.center}>
        <Text style={[styles.speed, { color: theme.text }]}>{speed}</Text>
        <Text style={[styles.unit, { color: theme.text }]}>kmph</Text>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={[styles.statValue, { color: theme.text }]}>
              {battery} <Text style={styles.small}>%</Text>
            </Text>
            <Text style={[styles.statLabel, { color: theme.muted }]}>
              CHARGE
            </Text>
          </View>

          <View style={styles.statBox}>
            <Text style={[styles.statValue, { color: theme.text }]}>
              {range} <Text style={styles.small}>km</Text>
            </Text>
            <Text style={[styles.statLabel, { color: theme.muted }]}>RANGE</Text>
          </View>
        </View>

        {/* Modes */}
        <View style={styles.modeRow}>
          {(["ECO", "SPORT", "TURBO"] as const).map((m) => {
            const active = m === activeMode;
            return (
              <Pressable key={m} onPress={() => setActiveMode(m)}>
                <Text
                  style={[
                    styles.modeText,
                    { color: active ? theme.accent : theme.muted },
                  ]}
                >
                  {m}
                </Text>
                <View
                  style={[
                    styles.modeUnderline,
                    { backgroundColor: active ? theme.accent : "transparent" },
                  ]}
                />
              </Pressable>
            );
          })}
        </View>

        {/* Total */}
        <View style={styles.totalWrap}>
          <Text style={[styles.totalValue, { color: theme.text }]}>
            {totalKm.toFixed(2)} <Text style={styles.small}>km</Text>
          </Text>
          <Text style={[styles.statLabel, { color: theme.muted }]}>
            TOTAL DISTANCE
          </Text>
        </View>

        {/* Greeting */}
        <Text style={{ color: theme.muted, marginTop: 18, fontWeight: "700" }}>
          Hi, {profile?.riderName} 👋
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,

    // ✅ Icons were too high -> now lowered
    paddingTop: 60,
  },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    borderWidth: 1,
    borderRadius: 18,

    paddingHorizontal: 14,
    paddingVertical: 12,

    // Floating feel
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },

    elevation: 6,
  },

  topIconBtn: {
    paddingHorizontal: 6,
    paddingVertical: 4,
  },

  divider: {
    height: 22,
    width: 1,
    backgroundColor: "rgba(150,150,150,0.25)",
    marginHorizontal: 6,
  },

  centerIconWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  centerIconText: {
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 1,
  },

  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    marginTop: -10,
  },

  speed: {
    fontSize: 86,
    fontWeight: "900",
    letterSpacing: 1,
    lineHeight: 92,
  },

  unit: {
    fontSize: 16,
    fontWeight: "700",
    marginTop: -4,
  },

  statsRow: {
    flexDirection: "row",
    gap: 70,
    marginTop: 22,
  },

  statBox: { alignItems: "center" },

  statValue: { fontSize: 30, fontWeight: "900" },

  small: { fontSize: 16, fontWeight: "700" },

  statLabel: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.5,
  },

  modeRow: {
    flexDirection: "row",
    gap: 36,
    marginTop: 34,
    alignItems: "center",
  },

  modeText: {
    fontSize: 18,
    fontWeight: "900",
    letterSpacing: 1,
  },

  modeUnderline: {
    marginTop: 8,
    height: 3,
    width: 34,
    borderRadius: 99,
  },

  totalWrap: { marginTop: 54, alignItems: "center" },

  totalValue: { fontSize: 36, fontWeight: "900" },
});
