import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useApp } from "../src/context/AppContext";
import { useAuth } from "../src/context/AuthContext";

const wheelSizes = ['24"', '26"', '27.5"', '29"', "700c"];

export default function Profile() {
  const router = useRouter();
  const { theme, profile, setProfileAndSave, logout } = useApp();
  const { isAuthed, logout: authLogout, user } = useAuth();

  const [riderName, setRiderName] = useState(profile?.riderName ?? "");
  const [wheelSize, setWheelSize] = useState(profile?.wheelSize ?? '26"');
  const [contact, setContact] = useState(profile?.contactNumber ?? "+91 ");

  if (!profile) return null;

  async function handleSave() {
    if (!riderName.trim()) {
      Alert.alert("Invalid", "Rider name cannot be empty.");
      return;
    }

    if (!profile) return;

    await setProfileAndSave({
      riderName: riderName.trim(),
      wheelSize,
      contactNumber: contact.trim(),
      warrantyStatus: profile.warrantyStatus,
      deviceType: profile.deviceType,
    });

    Alert.alert("Saved ✅", "Profile updated successfully!");
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      {/* Top Bar */}
      <View style={styles.topRow}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={26} color={theme.icon} />
        </Pressable>

        <Text style={[styles.title, { color: theme.text }]}>Profile</Text>

        <Pressable onPress={() => router.push("/tracking")}>
          <Ionicons name="location-outline" size={24} color={theme.icon} />
        </Pressable>
      </View>

      <View style={[styles.card, { backgroundColor: theme.card }]}>
        {/* Name */}
        <Text style={[styles.label, { color: theme.muted }]}>RIDER NAME</Text>
        <TextInput
          value={riderName}
          onChangeText={setRiderName}
          placeholder="Enter rider name"
          placeholderTextColor={theme.muted}
          style={[
            styles.input,
            { borderColor: theme.border, color: theme.text },
          ]}
        />

        {/* Wheel Size */}
        <Text style={[styles.label, { color: theme.muted, marginTop: 16 }]}>
          WHEEL SIZE
        </Text>

        <View style={styles.rowWrap}>
          {wheelSizes.map((w) => {
            const active = w === wheelSize;
            return (
              <Pressable
                key={w}
                onPress={() => setWheelSize(w)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? theme.accent : "transparent",
                    borderColor: theme.border,
                  },
                ]}
              >
                <Text
                  style={{
                    color: active ? "#fff" : theme.text,
                    fontWeight: "900",
                  }}
                >
                  {w}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Contact */}
        <Text style={[styles.label, { color: theme.muted, marginTop: 16 }]}>
          CONTACT NUMBER
        </Text>
        <TextInput
          value={contact}
          onChangeText={setContact}
          keyboardType="phone-pad"
          placeholder="+91 90000 00000"
          placeholderTextColor={theme.muted}
          style={[
            styles.input,
            { borderColor: theme.border, color: theme.text },
          ]}
        />

        {/* Meta */}
        <Text style={[styles.meta, { color: theme.muted }]}>
          Warranty: {profile.warrantyStatus} • Device: {profile.deviceType}
        </Text>
        <Text style={[styles.meta, { color: theme.muted }]}>
          Sync: {isAuthed ? `ON (${user?.username})` : "OFF"}
        </Text>

        {/* Save */}
        <Pressable
          style={[styles.btn, { backgroundColor: theme.accent }]}
          onPress={handleSave}
        >
          <Text style={styles.btnText}>Save Changes</Text>
        </Pressable>

        {/* Logout */}
        <Pressable
          style={[
            styles.logoutBtn,
            { borderColor: theme.border, backgroundColor: "transparent" },
          ]}
          onPress={async () => {
            await logout();
            await authLogout();
            router.replace("/setup");
          }}
        >
          <Text style={[styles.logoutText, { color: theme.text }]}>Logout</Text>
        </Pressable>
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

  card: { marginTop: 22, borderRadius: 18, padding: 18 },

  label: {
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 1.5,
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    fontWeight: "800",
  },

  rowWrap: { flexDirection: "row", flexWrap: "wrap", gap: 10 },

  chip: {
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 999,
  },

  meta: { marginTop: 14, fontWeight: "700" },

  btn: {
    marginTop: 18,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
  },

  btnText: { color: "#fff", fontSize: 15, fontWeight: "900" },

  logoutBtn: {
    marginTop: 12,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
  },

  logoutText: {
    fontSize: 15,
    fontWeight: "900",
  },
});
