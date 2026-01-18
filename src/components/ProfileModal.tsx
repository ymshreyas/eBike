import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

export default function ProfileModal({
  visible,
  onClose,
  profile,
  theme,
}: any) {
  if (!profile) return null;

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.backdrop}>
        <View style={[styles.card, { backgroundColor: theme.cardBg }]}>
          <Text style={[styles.title, { color: theme.textPrimary }]}>
            Profile
          </Text>

          <Text style={[styles.item, { color: theme.textSecondary }]}>
            Rider:{" "}
            <Text style={{ color: theme.textPrimary }}>{profile.riderName}</Text>
          </Text>

          <Text style={[styles.item, { color: theme.textSecondary }]}>
            Wheel size:{" "}
            <Text style={{ color: theme.textPrimary }}>{profile.wheelSize}</Text>
          </Text>

          <Text style={[styles.item, { color: theme.textSecondary }]}>
            Warranty:{" "}
            <Text style={{ color: theme.textPrimary }}>
              {profile.warrantyStatus}
            </Text>
          </Text>

          <Text style={[styles.item, { color: theme.textSecondary }]}>
            Contact:{" "}
            <Text style={{ color: theme.textPrimary }}>
              {profile.contactNumber}
            </Text>
          </Text>

          <Pressable
            onPress={onClose}
            style={[styles.btn, { backgroundColor: theme.accent }]}
          >
            <Text style={{ color: "#fff", fontWeight: "700" }}>Close</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    borderRadius: 18,
    padding: 18,
  },
  title: { fontSize: 20, fontWeight: "800", marginBottom: 10 },
  item: { fontSize: 15, marginBottom: 8 },
  btn: {
    marginTop: 10,
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: "center",
  },
});
