import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const modes = ["ECO", "SPORT", "TURBO"] as const;

export default function ModeSelector({
  activeMode,
  onChange,
  theme,
}: {
  activeMode: "ECO" | "SPORT" | "TURBO";
  onChange: (m: "ECO" | "SPORT" | "TURBO") => void;
  theme: any;
}) {
  return (
    <View style={styles.container}>
      {modes.map((m) => {
        const active = m === activeMode;
        return (
          <Pressable key={m} onPress={() => onChange(m)} style={styles.item}>
            <Text
              style={[
                styles.text,
                {
                  color: active ? theme.accent : theme.textSecondary,
                  fontWeight: active ? "800" : "500",
                },
              ]}
            >
              {m}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 30,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 30,
  },
  item: { padding: 10 },
  text: { fontSize: 18, letterSpacing: 1 },
});
