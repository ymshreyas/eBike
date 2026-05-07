import { Ionicons } from "@expo/vector-icons";
// import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useApp } from "../src/context/AppContext";
import { useAuth } from "../src/context/AuthContext";

function FeatureCard({
  icon,
  title,
  subtitle,
  theme,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  theme: any;
}) {
  return (
    <View style={[styles.feature, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <View style={[styles.featureIcon, { backgroundColor: theme.bg, borderColor: theme.border }]}>
        <Ionicons name={icon} size={18} color={theme.accent} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.featureTitle, { color: theme.text }]}>{title}</Text>
        <Text style={[styles.featureSub, { color: theme.muted }]}>{subtitle}</Text>
      </View>
    </View>
  );
}

export default function Welcome() {
  const router = useRouter();
  const { theme } = useApp();
  const { isAuthed, user } = useAuth();

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      {/* <LinearGradient
        colors={[`${theme.accent}33`, "transparent"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.heroGlow}
      /> */}

      <View style={styles.headerRow}>
        <View style={[styles.logo, { borderColor: theme.border }]}>
          <Ionicons name="bicycle" size={22} color={theme.accent} />
        </View>
        <Pressable onPress={() => router.push("/setup")} style={styles.skipBtn}>
          <Text style={{ color: theme.muted, fontWeight: "900" }}>Skip</Text>
        </Pressable>
      </View>

      <Text style={[styles.title, { color: theme.text }]}>E‑Bike</Text>
      <Text style={[styles.subtitle, { color: theme.muted }]}>
        Control your ride, view telemetry, and keep your profile synced.
      </Text>

      <View style={{ marginTop: 18, gap: 12 }}>
        <FeatureCard
          icon="bluetooth"
          title="BLE device control"
          subtitle="Power lock, brake, and more via secure BLE commands."
          theme={theme}
        />
        <FeatureCard
          icon="speedometer-outline"
          title="Live telemetry"
          subtitle="Battery, temperature, speed, cadence — updated from the device."
          theme={theme}
        />
        <FeatureCard
          icon="cloud-outline"
          title="Profile sync"
          subtitle="Login once and keep your profile consistent across devices."
          theme={theme}
        />
      </View>

      <View style={{ flex: 1 }} />

      {isAuthed ? (
        <View style={[styles.authedCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={{ color: theme.muted, fontWeight: "800" }}>Signed in as</Text>
          <Text style={{ color: theme.text, fontWeight: "900", marginTop: 2 }}>
            {user?.username}
          </Text>
          <Pressable
            onPress={() => router.replace("/setup")}
            style={[styles.primaryBtn, { backgroundColor: theme.accent }]}
          >
            <Text style={styles.primaryText}>Continue</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <Pressable
            onPress={() => router.push("/auth")}
            style={[styles.primaryBtn, { backgroundColor: theme.accent }]}
          >
            <Text style={styles.primaryText}>Login / Create account</Text>
          </Pressable>

          <Pressable
            onPress={() => router.push("/setup")}
            style={[styles.secondaryBtn, { borderColor: theme.border }]}
          >
            <Text style={[styles.secondaryText, { color: theme.text }]}>
              Continue without login
            </Text>
          </Pressable>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, paddingTop: 52, paddingBottom: 28 },
  // heroGlow: {
  //   position: "absolute",
  //   top: -120,
  //   left: -80,
  //   right: -80,
  //   height: 280,
  //   borderRadius: 220,
  // },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  skipBtn: { paddingHorizontal: 10, paddingVertical: 8 },
  title: { marginTop: 18, fontSize: 44, fontWeight: "900", letterSpacing: 0.5 },
  subtitle: { marginTop: 8, fontSize: 14, fontWeight: "700", lineHeight: 20 },
  feature: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 14,
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },
  featureIcon: {
    width: 34,
    height: 34,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  featureTitle: { fontSize: 15, fontWeight: "900" },
  featureSub: { marginTop: 2, fontSize: 12, fontWeight: "700", lineHeight: 16 },
  primaryBtn: {
    marginTop: 16,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
  },
  primaryText: { color: "#fff", fontSize: 15, fontWeight: "900" },
  secondaryBtn: {
    marginTop: 10,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
  },
  secondaryText: { fontSize: 15, fontWeight: "900" },
  authedCard: { marginTop: 12, borderWidth: 1, borderRadius: 18, padding: 16 },
});

