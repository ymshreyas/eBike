import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useApp } from "../src/context/AppContext";

export default function Tracking() {
  const router = useRouter();
  const { theme, profile } = useApp();

  const isPro = profile?.deviceType === "Pro";

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={styles.topRow}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={26} color={theme.icon} />
        </Pressable>

        <Text style={[styles.title, { color: theme.text }]}>Tracking</Text>

        <View style={{ width: 26 }} />
      </View>

      <View
        style={[
          styles.card,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        {isPro ? (
          <>
            <Text style={{ color: theme.text, fontWeight: "900", fontSize: 16 }}>
              GPS tracking enabled ✅
            </Text>
            <Text style={{ color: theme.muted, marginTop: 10, fontWeight: "700" }}>
              Current location: 12.9716, 77.5946
            </Text>
          </>
        ) : (
          <>
            <Text style={{ color: theme.text, fontWeight: "900", fontSize: 16 }}>
              Tracking unavailable
            </Text>
            <Text style={{ color: theme.muted, marginTop: 10, fontWeight: "700" }}>
              Upgrade to Pro to enable tracking 📍
            </Text>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, paddingTop: 60 },

  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  title: { fontSize: 18, fontWeight: "900" },

  card: {
    marginTop: 22,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
  },
});
