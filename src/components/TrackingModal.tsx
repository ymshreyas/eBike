import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

export default function TrackingModal({
  visible,
  onClose,
  profile,
  theme,
}: any) {
  const isPro = profile?.deviceType === "Pro";

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.backdrop}>
        <View style={[styles.card, { backgroundColor: theme.cardBg }]}>
          <Text style={[styles.title, { color: theme.textPrimary }]}>
            Tracking
          </Text>

          {isPro ? (
            <>
              <Text style={[styles.item, { color: theme.textSecondary }]}>
                Coordinates:
              </Text>
              <Text style={{ color: theme.textPrimary, fontWeight: "700" }}>
                12.9716, 77.5946
              </Text>

              <Pressable
                style={[styles.btn, { backgroundColor: theme.accent }]}
                onPress={() => {}}
              >
                <Text style={{ color: "#fff", fontWeight: "700" }}>
                  Open in Maps
                </Text>
              </Pressable>
            </>
          ) : (
            <>
              <Text style={[styles.item, { color: theme.textSecondary }]}>
                Upgrade to Pro to enable tracking
              </Text>

              <Pressable
                style={[styles.btn, { backgroundColor: theme.accent }]}
                onPress={onClose}
              >
                <Text style={{ color: "#fff", fontWeight: "700" }}>Okay</Text>
              </Pressable>
            </>
          )}

          <Pressable onPress={onClose} style={styles.closeTextBtn}>
            <Text style={{ color: theme.textSecondary }}>Close</Text>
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
  card: { width: "100%", borderRadius: 18, padding: 18 },
  title: { fontSize: 20, fontWeight: "800", marginBottom: 10 },
  item: { fontSize: 15, marginBottom: 8 },
  btn: {
    marginTop: 12,
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: "center",
  },
  closeTextBtn: { marginTop: 12, alignItems: "center" },
});
