import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useAuth } from "../src/context/AuthContext";
import { useApp } from "../src/context/AppContext";

export default function AuthScreen() {
  const router = useRouter();
  const { theme } = useApp();
  const { register, login, isAuthed, loading } = useAuth();

  const [mode, setMode] = useState<"login" | "register">("login");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [riderName, setRiderName] = useState("");
  const [wheelSize, setWheelSize] = useState('26"');
  const [contactNumber, setContactNumber] = useState("+91 ");

  const wheelSizes = ['24"', '26"', '27.5"', '29"', "700c"];

  async function onSubmit() {
    try {
      const u = username.trim();
      if (!u) return Alert.alert("Missing", "Enter username.");
      if (!password) return Alert.alert("Missing", "Enter password.");

      if (mode === "register") {
        const e = email.trim().toLowerCase();
        if (!e) return Alert.alert("Missing", "Enter email.");
        if (!riderName.trim()) return Alert.alert("Missing", "Enter rider name.");
        if (!contactNumber.trim()) return Alert.alert("Missing", "Enter contact number.");

        await register({
          username: u,
          email: e,
          password,
          riderName: riderName.trim(),
          wheelSize,
          contactNumber: contactNumber.trim(),
          warrantyStatus: "Active",
          deviceType: "Standard",
        });
      } else {
        await login(u, password);
      }

      router.replace("/setup");
    } catch (err: any) {
      const msg =
        err?.kind === "network"
          ? err.message
          : err?.kind === "http"
          ? `Request failed (${err.status})`
          : "Failed";
      Alert.alert("Auth failed", msg);
    }
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={styles.topRow}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={26} color={theme.icon} />
        </Pressable>
        <Text style={[styles.title, { color: theme.text }]}>
          {mode === "login" ? "Login" : "Create account"}
        </Text>
        <View style={{ width: 26 }} />
      </View>

      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <Text style={[styles.label, { color: theme.muted }]}>USERNAME</Text>
        <TextInput
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          placeholder="your username"
          placeholderTextColor={theme.muted}
          style={[styles.input, { borderColor: theme.border, color: theme.text }]}
        />

        {mode === "register" && (
          <>
            <Text style={[styles.label, { color: theme.muted, marginTop: 14 }]}>
              EMAIL
            </Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              placeholder="you@example.com"
              placeholderTextColor={theme.muted}
              style={[styles.input, { borderColor: theme.border, color: theme.text }]}
            />

            <Text style={[styles.label, { color: theme.muted, marginTop: 14 }]}>
              RIDER NAME
            </Text>
            <TextInput
              value={riderName}
              onChangeText={setRiderName}
              placeholder="Your name"
              placeholderTextColor={theme.muted}
              style={[styles.input, { borderColor: theme.border, color: theme.text }]}
            />

            <Text style={[styles.label, { color: theme.muted, marginTop: 14 }]}>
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
                    <Text style={{ color: active ? "#fff" : theme.text, fontWeight: "900" }}>
                      {w}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={[styles.label, { color: theme.muted, marginTop: 14 }]}>
              CONTACT NUMBER
            </Text>
            <TextInput
              value={contactNumber}
              onChangeText={setContactNumber}
              keyboardType="phone-pad"
              placeholder="+91 90000 00000"
              placeholderTextColor={theme.muted}
              style={[styles.input, { borderColor: theme.border, color: theme.text }]}
            />
          </>
        )}

        <Text style={[styles.label, { color: theme.muted, marginTop: 14 }]}>
          PASSWORD
        </Text>
        <TextInput
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="min 8 chars"
          placeholderTextColor={theme.muted}
          style={[styles.input, { borderColor: theme.border, color: theme.text }]}
        />

        <Pressable
          onPress={onSubmit}
          disabled={loading}
          style={[styles.btn, { backgroundColor: theme.accent, opacity: loading ? 0.7 : 1 }]}
        >
          <Text style={styles.btnText}>
            {isAuthed ? "Continue" : mode === "login" ? "Login" : "Register"}
          </Text>
        </Pressable>

        <Pressable
          onPress={() => setMode((m) => (m === "login" ? "register" : "login"))}
          style={{ marginTop: 12, alignItems: "center" }}
        >
          <Text style={{ color: theme.muted, fontWeight: "800" }}>
            {mode === "login"
              ? "New here? Create an account"
              : "Already have an account? Login"}
          </Text>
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
  rowWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  chip: {
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 999,
  },
  btn: {
    marginTop: 18,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
  },
  btnText: { color: "#fff", fontSize: 15, fontWeight: "900" },
});

