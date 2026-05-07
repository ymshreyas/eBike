// import React, { useEffect } from "react";
// import { View, Text, StyleSheet, Pressable } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
// import { useRouter } from "expo-router";

// import { useApp } from "../src/context/AppContext";
// import { useBluetooth } from "../src/context/BluetoothContext";

// export default function Index() {
//   const router = useRouter();
//   const { theme, toggleTheme, themeMode, profile, loadingProfile } = useApp();

//   const { telemetry, connectionStatus, connectedDevice, sendCommand } =
//     useBluetooth();

//   const isConnected = connectionStatus === "CONNECTED";

//   // Redirect to setup if profile missing
//   useEffect(() => {
//     if (!loadingProfile && !profile) {
//       router.replace("/setup");
//     }
//   }, [loadingProfile, profile]);

//   if (loadingProfile) return null;

//   const speed = telemetry.speed ?? 0;
//   const battery = telemetry.batteryPct ?? 0;
//   const range = Math.round((battery / 100) * 40); // simple estimate
//   const totalKm = 8365; // keep static or later from IoT

//   const powerOn = telemetry.power === 1;

//   return (
//     <View style={[styles.container, { backgroundColor: theme.bg }]}>
//       {/* Top Bar */}
//       <View
//         style={[
//           styles.topBar,
//           { backgroundColor: theme.card, borderColor: theme.border },
//         ]}
//       >
//         <Pressable
//           onPress={() => router.push("/profile")}
//           style={styles.topIconBtn}
//         >
//           <Ionicons name="person-outline" size={24} color={theme.icon} />
//         </Pressable>

//         <View style={styles.divider} />

//         <View style={styles.centerIconWrap}>
//           <Ionicons
//             name="flash"
//             size={20}
//             color={isConnected ? theme.accent : theme.muted}
//           />
//           <Text style={[styles.centerIconText, { color: theme.muted }]}>
//             {isConnected ? "ON" : "OFF"}
//           </Text>
//         </View>

//         <View style={styles.divider} />

//         <Pressable
//           onPress={() => router.push("/tracking")}
//           style={styles.topIconBtn}
//         >
//           <Ionicons name="location-outline" size={24} color={theme.icon} />
//         </Pressable>

//         <View style={styles.divider} />

//         <Pressable
//           onPress={() => router.push("/bluetooth")}
//           style={styles.topIconBtn}
//         >
//           <Ionicons name="bluetooth-outline" size={24} color={theme.icon} />
//         </Pressable>

//         <View style={styles.divider} />

//         <Pressable onPress={toggleTheme} style={styles.topIconBtn}>
//           <Ionicons
//             name={themeMode === "dark" ? "sunny-outline" : "moon-outline"}
//             size={22}
//             color={theme.icon}
//           />
//         </Pressable>
//       </View>

//       {/* Connection label */}
//       <Text style={{ color: theme.muted, marginTop: 14, fontWeight: "800" }}>
//         {connectedDevice
//           ? `Connected: ${connectedDevice.name || connectedDevice.id}`
//           : "Not connected"}
//       </Text>

//       {/* Center Dashboard */}
//       <View style={styles.center}>
//         <Text style={[styles.speed, { color: theme.text }]}>
//           {Math.round(speed)}
//         </Text>
//         <Text style={[styles.unit, { color: theme.text }]}>kmph</Text>

//         {/* Stats */}
//         <View style={styles.statsRow}>
//           <View style={styles.statBox}>
//             <Text style={[styles.statValue, { color: theme.text }]}>
//               {battery} <Text style={styles.small}>%</Text>
//             </Text>
//             <Text style={[styles.statLabel, { color: theme.muted }]}>
//               CHARGE
//             </Text>
//           </View>

//           <View style={styles.statBox}>
//             <Text style={[styles.statValue, { color: theme.text }]}>
//               {range} <Text style={styles.small}>km</Text>
//             </Text>
//             <Text style={[styles.statLabel, { color: theme.muted }]}>
//               RANGE
//             </Text>
//           </View>
//         </View>

//         {/* Power Toggle */}
//         <Pressable
//           onPress={() => sendCommand("power", powerOn ? 0 : 1)}
//           disabled={!isConnected}
//           style={[
//             styles.powerBtn,
//             {
//               backgroundColor: powerOn ? theme.accent : theme.card,
//               borderColor: theme.border,
//             },
//           ]}
//         >
//           <Ionicons
//             name="power"
//             size={26}
//             color={powerOn ? "#fff" : theme.text}
//           />
//         </Pressable>

//         {/* Total */}
//         <View style={styles.totalWrap}>
//           <Text style={[styles.totalValue, { color: theme.text }]}>
//             {totalKm.toFixed(2)} <Text style={styles.small}>km</Text>
//           </Text>
//           <Text style={[styles.statLabel, { color: theme.muted }]}>
//             TOTAL DISTANCE
//           </Text>
//         </View>

//         <Text style={{ color: theme.muted, marginTop: 18, fontWeight: "700" }}>
//           Hi, {profile?.riderName} 👋
//         </Text>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, paddingHorizontal: 24, paddingTop: 60 },

//   topBar: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     borderWidth: 1,
//     borderRadius: 18,
//     paddingHorizontal: 14,
//     paddingVertical: 12,
//     shadowColor: "#000",
//     shadowOpacity: 0.15,
//     shadowRadius: 10,
//     shadowOffset: { width: 0, height: 6 },
//     elevation: 6,
//   },

//   topIconBtn: { paddingHorizontal: 6, paddingVertical: 4 },

//   divider: {
//     height: 22,
//     width: 1,
//     backgroundColor: "rgba(150,150,150,0.25)",
//     marginHorizontal: 6,
//   },

//   centerIconWrap: { flexDirection: "row", alignItems: "center", gap: 6 },

//   centerIconText: { fontSize: 12, fontWeight: "900", letterSpacing: 1 },

//   center: { flex: 1, alignItems: "center", justifyContent: "center", marginTop: -10 },

//   speed: { fontSize: 86, fontWeight: "900", letterSpacing: 1, lineHeight: 92 },

//   unit: { fontSize: 16, fontWeight: "700", marginTop: -4 },

//   statsRow: { flexDirection: "row", gap: 70, marginTop: 22 },

//   statBox: { alignItems: "center" },

//   statValue: { fontSize: 30, fontWeight: "900" },

//   small: { fontSize: 16, fontWeight: "700" },

//   statLabel: { marginTop: 4, fontSize: 12, fontWeight: "800", letterSpacing: 1.5 },

//   powerBtn: {
//     marginTop: 30,
//     borderRadius: 40,
//     width: 72,
//     height: 72,
//     borderWidth: 1,
//     alignItems: "center",
//     justifyContent: "center",
//   },

//   totalWrap: { marginTop: 54, alignItems: "center" },

//   totalValue: { fontSize: 36, fontWeight: "900" },
// });
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useApp } from "../src/context/AppContext";
import { useBluetooth } from "../src/context/BluetoothContext";

export default function Index() {
  const router = useRouter();
  const { theme, toggleTheme, themeMode, profile, loadingProfile } = useApp();
  const { telemetry, connectionStatus, connectedDevice, sendCommand } =
    useBluetooth();

  const isConnected = connectionStatus === "CONNECTED";

  useEffect(() => {
    if (!loadingProfile && !profile) router.replace("/welcome");
  }, [loadingProfile, profile, router]);

  if (loadingProfile) return null;

  const speed = telemetry.speed ?? 0;
  const battery = telemetry.batteryPct ?? 0;
  const temperature = telemetry.temperature ?? 0;
  const cadence = telemetry.cadence ?? 0;
  const brake = telemetry.brake ?? 0;
  const powerOn = telemetry.power === 1;

  const range = Math.round((battery / 100) * 40);
  const totalKm = 8365;

  function togglePower() {
    console.log("POWER BUTTON PRESSED");
    sendCommand("power", powerOn ? 0 : 1);
  }

  function toggleBrake() {
    console.log("BRAKE BUTTON PRESSED");
    sendCommand("brake", brake ? 0 : 1);
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      {/* Top Bar */}
      <View
        style={[
          styles.topBar,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <Pressable onPress={() => router.push("/profile")} style={styles.topIconBtn}>
          <Ionicons name="person-outline" size={24} color={theme.icon} />
        </Pressable>

        <View style={styles.centerIconWrap}>
          <Ionicons
            name="flash"
            size={20}
            color={isConnected ? theme.accent : theme.muted}
          />
          <Text style={[styles.centerIconText, { color: theme.muted }]}>
            {isConnected ? "CONNECTED" : "DISCONNECTED"}
          </Text>
        </View>

        <View style={styles.rightIcons}>
          <Pressable onPress={() => router.push("/bluetooth")} style={styles.topIconBtn}>
            <Ionicons name="bluetooth-outline" size={24} color={theme.icon} />
          </Pressable>

          <Pressable onPress={toggleTheme} style={styles.topIconBtn}>
            <Ionicons
              name={themeMode === "dark" ? "sunny-outline" : "moon-outline"}
              size={22}
              color={theme.icon}
            />
          </Pressable>
        </View>
      </View>

      {/* Device label */}
      <Text style={{ color: theme.muted, marginTop: 14, fontWeight: "700" }}>
        {connectedDevice
          ? `Connected to ${connectedDevice.name || connectedDevice.id}`
          : "No device connected"}
      </Text>

      {/* SPEED */}
      <View style={styles.center}>
        <Text
          style={[
            styles.speed,
            { color: isConnected ? theme.text : theme.muted },
          ]}
        >
          {Math.round(speed)}
        </Text>
        <Text style={[styles.unit, { color: theme.muted }]}>km/h</Text>

        {/* Battery + Range */}
        <View style={styles.statsRow}>
          <StatCard label="BATTERY" value={`${battery}%`} theme={theme} />
          <StatCard label="RANGE" value={`${range} km`} theme={theme} />
        </View>

        {/* CONTROL */}
        <View style={styles.controlsRow}>
          {/* POWER */}
          <Pressable
            onPress={togglePower}
            disabled={!isConnected}
            style={[
              styles.powerBtn,
              {
                backgroundColor: powerOn ? theme.accent : theme.card,
                borderColor: theme.border,
                opacity: isConnected ? 1 : 0.4,
              },
            ]}
          >
            <Ionicons
              name="power"
              size={28}
              color={powerOn ? "#fff" : theme.text}
            />
            <Text style={[styles.controlText, { color: theme.text }]}>
              POWER
            </Text>
          </Pressable>

          {/* BRAKE */}
          <Pressable
            onPress={toggleBrake}
            disabled={!isConnected}
            style={[
              styles.brakeBtn,
              {
                backgroundColor: brake ? "#FF4D4D" : theme.card,
                borderColor: theme.border,
                opacity: isConnected ? 1 : 0.4,
              },
            ]}
          >
            <Ionicons
              name="hand-left"
              size={26}
              color={brake ? "#fff" : theme.text}
            />
            <Text style={[styles.controlText, { color: theme.text }]}>
              BRAKE
            </Text>
          </Pressable>
        </View>

        {/* TELEMETRY */}
        <View
          style={[
            styles.telemetryCard,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <TelemetryItem
            label="TEMP"
            value={`${temperature.toFixed(1)}°C`}
            theme={theme}
          />
          <TelemetryItem
            label="CADENCE"
            value={`${cadence} rpm`}
            theme={theme}
          />
          <TelemetryItem
            label="BRAKE"
            value={brake ? "ON" : "OFF"}
            theme={theme}
            highlight={brake === 1}
          />
          <TelemetryItem
            label="POWER"
            value={powerOn ? "ON" : "OFF"}
            theme={theme}
            highlight={powerOn}
          />
        </View>

        {/* TOTAL */}
        <View style={styles.totalWrap}>
          <Text style={[styles.totalValue, { color: theme.text }]}>
            {totalKm.toFixed(1)} km
          </Text>
          <Text style={[styles.totalLabel, { color: theme.muted }]}>
            TOTAL DISTANCE
          </Text>
        </View>

        <Text style={{ color: theme.muted, marginTop: 18, fontWeight: "700" }}>
          Hi, {profile?.riderName} 👋
        </Text>
      </View>
    </View>
  );
}

/* ---------- COMPONENTS ---------- */

function StatCard({ label, value, theme }: any) {
  return (
    <View
      style={[
        styles.statCard,
        { backgroundColor: theme.card, borderColor: theme.border },
      ]}
    >
      <Text style={[styles.statValue, { color: theme.text }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: theme.muted }]}>{label}</Text>
    </View>
  );
}

function TelemetryItem({ label, value, theme, highlight = false }: any) {
  return (
    <View style={styles.telemetryItem}>
      <Text
        style={[
          styles.telemetryValue,
          { color: highlight ? theme.accent : theme.text },
        ]}
      >
        {value}
      </Text>
      <Text style={[styles.telemetryLabel, { color: theme.muted }]}>
        {label}
      </Text>
    </View>
  );
}

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, paddingTop: 60 },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },

  topIconBtn: { padding: 6 },

  centerIconWrap: { flexDirection: "row", alignItems: "center", gap: 6 },

  centerIconText: { fontSize: 12, fontWeight: "800", letterSpacing: 1 },

  rightIcons: { flexDirection: "row", gap: 8 },

  center: { flex: 1, alignItems: "center", justifyContent: "center" },

  speed: { fontSize: 92, fontWeight: "900" },

  unit: { fontSize: 16, fontWeight: "600", marginTop: -4 },

  statsRow: { flexDirection: "row", gap: 14, marginTop: 22 },

  statCard: {
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 22,
    alignItems: "center",
  },

  statValue: { fontSize: 26, fontWeight: "900" },

  statLabel: { marginTop: 4, fontSize: 11, fontWeight: "800", letterSpacing: 1 },

  controlsRow: {
    flexDirection: "row",
    gap: 18,
    marginTop: 26,
  },

  powerBtn: {
    borderWidth: 1,
    borderRadius: 50,
    width: 90,
    height: 90,
    alignItems: "center",
    justifyContent: "center",
  },

  brakeBtn: {
    borderWidth: 1,
    borderRadius: 50,
    width: 90,
    height: 90,
    alignItems: "center",
    justifyContent: "center",
  },

  controlText: {
    marginTop: 6,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
  },

  telemetryCard: {
    marginTop: 26,
    borderRadius: 16,
    borderWidth: 1,
    paddingVertical: 18,
    paddingHorizontal: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },

  telemetryItem: { alignItems: "center", flex: 1 },

  telemetryValue: { fontSize: 18, fontWeight: "900" },

  telemetryLabel: {
    marginTop: 4,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
  },

  totalWrap: { marginTop: 34, alignItems: "center" },

  totalValue: { fontSize: 34, fontWeight: "900" },

  totalLabel: { marginTop: 4, fontSize: 11, fontWeight: "800", letterSpacing: 1 },
});