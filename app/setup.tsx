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

export default function Setup() {
  const router = useRouter();
  const { theme, setProfileAndSave } = useApp();
  const { isAuthed } = useAuth();

  const [riderName, setRiderName] = useState("");
  const [wheelSize, setWheelSize] = useState('26"');
  const [contact, setContact] = useState("+91 ");

  async function handleContinue() {
    if (!riderName.trim()) {
      Alert.alert("Missing name", "Please enter rider name.");
      return;
    }

    await setProfileAndSave({
      riderName: riderName.trim(),
      wheelSize,
      contactNumber: contact.trim() || "+91 ",
      warrantyStatus: "Active",
      deviceType: "Standard",
    });

    router.replace("/");
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <Text style={[styles.title, { color: theme.text }]}>E-Bike</Text>
      <Text style={[styles.sub, { color: theme.muted }]}>
        Let’s set up your ride 🚴‍♂️
      </Text>

      <View style={[styles.card, { backgroundColor: theme.card }]}>
        {!isAuthed && (
          <Pressable
            onPress={() => router.push("/auth")}
            style={[styles.outlineBtn, { borderColor: theme.border }]}
          >
            <Text style={[styles.outlineText, { color: theme.text }]}>
              Login for profile sync
            </Text>
          </Pressable>
        )}

        <Text style={[styles.label, { color: theme.muted }]}>Rider Name</Text>
        <TextInput
          value={riderName}
          onChangeText={setRiderName}
          placeholder="Enter your name"
          placeholderTextColor={theme.muted}
          style={[
            styles.input,
            { borderColor: theme.border, color: theme.text },
          ]}
        />

        <Text style={[styles.label, { color: theme.muted, marginTop: 14 }]}>
          Wheel Size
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
                    fontWeight: "800",
                  }}
                >
                  {w}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={[styles.label, { color: theme.muted, marginTop: 14 }]}>
          Contact Number
        </Text>
        <TextInput
          value={contact}
          onChangeText={setContact}
          placeholder="+91 90000 00000"
          placeholderTextColor={theme.muted}
          keyboardType="phone-pad"
          style={[
            styles.input,
            { borderColor: theme.border, color: theme.text },
          ]}
        />

        <Pressable
          onPress={handleContinue}
          style={[styles.btn, { backgroundColor: theme.accent }]}
        >
          <Text style={styles.btnText}>Continue</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, paddingTop: 70 },
  title: { fontSize: 42, fontWeight: "900", letterSpacing: 1 },
  sub: { marginTop: 6, fontSize: 14, fontWeight: "600" },
  card: {
    marginTop: 24,
    padding: 18,
    borderRadius: 18,
  },
  outlineBtn: {
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: "center",
    marginBottom: 14,
  },
  outlineText: { fontSize: 14, fontWeight: "900" },
  label: {
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    fontWeight: "700",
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
  btnText: { color: "#fff", fontSize: 16, fontWeight: "900" },
});
