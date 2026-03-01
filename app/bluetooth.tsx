// import { Ionicons } from "@expo/vector-icons";
// import { useRouter } from "expo-router";
// import React from "react";
// import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
// import type { Device } from "react-native-ble-plx";

// import { useApp } from "../src/context/AppContext";
// import { useBluetooth } from "../src/context/BluetoothContext";

// export default function BluetoothPage() {
//   const router = useRouter();
//   const { theme } = useApp();

//   const {
//     isScanning,
//     devices,
//     connectedDevice,
//     connectionStatus,
//     startScan,
//     stopScan,
//     connectToDevice,
//     disconnectDevice,
//   } = useBluetooth();

//   return (
//     <View style={[styles.container, { backgroundColor: theme.bg }]}>
//       {/* Top Bar */}
//       <View style={styles.topRow}>
//         <Pressable onPress={() => router.back()}>
//           <Ionicons name="arrow-back" size={26} color={theme.icon} />
//         </Pressable>

//         <Text style={[styles.title, { color: theme.text }]}>Bluetooth</Text>

//         <View style={{ width: 26 }} />
//       </View>

//       {/* Status Card */}
//       <View
//         style={[
//           styles.card,
//           { backgroundColor: theme.card, borderColor: theme.border },
//         ]}
//       >
//         <Text style={[styles.label, { color: theme.muted }]}>STATUS</Text>

//         <Text style={[styles.value, { color: theme.text }]}>
//           {connectionStatus}
//         </Text>

//         {connectedDevice ? (
//           <Text style={{ color: theme.muted, marginTop: 6, fontWeight: "700" }}>
//             Connected: {connectedDevice.name || connectedDevice.id}
//           </Text>
//         ) : (
//           <Text style={{ color: theme.muted, marginTop: 6, fontWeight: "700" }}>
//             No device connected
//           </Text>
//         )}

//         <View style={{ height: 14 }} />

//         {!isScanning ? (
//           <Pressable
//             onPress={startScan}
//             style={[styles.btn, { backgroundColor: theme.accent }]}
//           >
//             <Text style={styles.btnText}>Scan Devices</Text>
//           </Pressable>
//         ) : (
//           <Pressable
//             onPress={stopScan}
//             style={[styles.btn, { backgroundColor: theme.accent }]}
//           >
//             <Text style={styles.btnText}>Stop Scan</Text>
//           </Pressable>
//         )}

//         {connectedDevice && (
//           <Pressable
//             onPress={disconnectDevice}
//             style={[styles.btnOutline, { borderColor: theme.border }]}
//           >
//             <Text style={[styles.btnOutlineText, { color: theme.text }]}>
//               Disconnect
//             </Text>
//           </Pressable>
//         )}
//       </View>

//       <Text style={[styles.sectionTitle, { color: theme.text }]}>
//         Nearby Devices
//       </Text>

//       <FlatList
//         data={devices}
//         keyExtractor={(item) => item.id}
//         contentContainerStyle={{ paddingBottom: 30 }}
//         ListEmptyComponent={
//           <Text style={{ color: theme.muted, fontWeight: "700", marginTop: 10 }}>
//             {isScanning ? "Scanning..." : "No devices found yet."}
//           </Text>
//         }
//         renderItem={({ item }: { item: Device }) => {
//           const isConnected = connectedDevice?.id === item.id;

//           return (
//             <Pressable
//               onPress={() => connectToDevice(item)}
//               style={[
//                 styles.deviceCard,
//                 {
//                   backgroundColor: theme.card,
//                   borderColor: isConnected ? theme.accent : theme.border,
//                 },
//               ]}
//             >
//               <View style={{ flex: 1 }}>
//                 <Text style={{ color: theme.text, fontWeight: "900", fontSize: 16 }}>
//                   {item.name || "Unnamed Device"}
//                 </Text>
//                 <Text style={{ color: theme.muted, fontWeight: "700", marginTop: 4 }}>
//                   {item.id}
//                 </Text>
//               </View>

//               <Text
//                 style={{
//                   color: isConnected ? theme.accent : theme.muted,
//                   fontWeight: "900",
//                 }}
//               >
//                 {isConnected ? "Connected" : "Connect"}
//               </Text>
//             </Pressable>
//           );
//         }}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, paddingHorizontal: 24, paddingTop: 60 },

//   topRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//   },

//   title: { fontSize: 18, fontWeight: "900" },

//   card: {
//     marginTop: 22,
//     borderRadius: 18,
//     padding: 18,
//     borderWidth: 1,
//   },

//   label: {
//     fontSize: 12,
//     fontWeight: "900",
//     letterSpacing: 1.5,
//   },

//   value: {
//     marginTop: 8,
//     fontSize: 18,
//     fontWeight: "900",
//   },

//   btn: {
//     paddingVertical: 14,
//     borderRadius: 16,
//     alignItems: "center",
//   },

//   btnText: { color: "#fff", fontSize: 15, fontWeight: "900" },

//   btnOutline: {
//     marginTop: 10,
//     paddingVertical: 14,
//     borderRadius: 16,
//     alignItems: "center",
//     borderWidth: 1,
//   },

//   btnOutlineText: { fontSize: 15, fontWeight: "900" },

//   sectionTitle: { marginTop: 18, fontSize: 16, fontWeight: "900" },

//   deviceCard: {
//     marginTop: 12,
//     borderRadius: 16,
//     padding: 16,
//     borderWidth: 1,
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 12,
//   },
// });

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import type { Device } from "react-native-ble-plx";

import { useApp } from "../src/context/AppContext";
import { useBluetooth } from "../src/context/BluetoothContext";

export default function BluetoothPage() {
  const router = useRouter();
  const { theme } = useApp();

  const {
    isScanning,
    devices,
    connectedDevice,
    connectionStatus,
    startScan,
    stopScan,
    connectToDevice,
    disconnectDevice,
  } = useBluetooth();

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      {/* Top Bar */}
      <View style={styles.topRow}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={26} color={theme.icon} />
        </Pressable>

        <Text style={[styles.title, { color: theme.text }]}>Bluetooth</Text>

        <View style={{ width: 26 }} />
      </View>

      {/* Status Card */}
      <View
        style={[
          styles.card,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <Text style={[styles.label, { color: theme.muted }]}>STATUS</Text>

        <Text style={[styles.value, { color: theme.text }]}>
          {connectionStatus}
        </Text>

        <Text style={{ color: theme.muted, marginTop: 6, fontWeight: "700" }}>
          {connectedDevice
            ? `Connected: ${connectedDevice.name || connectedDevice.id}`
            : "No device connected"}
        </Text>

        <View style={{ height: 14 }} />

        {!isScanning ? (
          <Pressable
            onPress={startScan}
            style={[styles.btn, { backgroundColor: theme.accent }]}
          >
            <Text style={styles.btnText}>Scan Devices</Text>
          </Pressable>
        ) : (
          <Pressable
            onPress={stopScan}
            style={[styles.btn, { backgroundColor: theme.accent }]}
          >
            <Text style={styles.btnText}>Stop Scan</Text>
          </Pressable>
        )}

        {connectedDevice && (
          <Pressable
            onPress={disconnectDevice}
            style={[styles.btnOutline, { borderColor: theme.border }]}
          >
            <Text style={[styles.btnOutlineText, { color: theme.text }]}>
              Disconnect
            </Text>
          </Pressable>
        )}
      </View>

      <Text style={[styles.sectionTitle, { color: theme.text }]}>
        Nearby Devices
      </Text>

      <FlatList
        data={devices}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 30 }}
        ListEmptyComponent={
          <Text style={{ color: theme.muted, fontWeight: "700", marginTop: 10 }}>
            {isScanning ? "Scanning..." : "No devices found yet."}
          </Text>
        }
        renderItem={({ item }: { item: Device }) => {
          const isConnected = connectedDevice?.id === item.id;

          return (
            <Pressable
              onPress={() => connectToDevice(item)}
              style={[
                styles.deviceCard,
                {
                  backgroundColor: theme.card,
                  borderColor: isConnected ? theme.accent : theme.border,
                },
              ]}
            >
              <View style={{ flex: 1 }}>
                <Text style={{ color: theme.text, fontWeight: "900", fontSize: 16 }}>
                  {item.name || "Unnamed Device"}
                </Text>

                <Text style={{ color: theme.muted, fontWeight: "700", marginTop: 4 }}>
                  {item.id}
                </Text>

                <Text style={{ color: theme.muted, fontWeight: "700", marginTop: 6 }}>
                  RSSI: {item.rssi ?? "N/A"}
                </Text>
              </View>

              <Text
                style={{
                  color: isConnected ? theme.accent : theme.muted,
                  fontWeight: "900",
                }}
              >
                {isConnected ? "Connected" : "Connect"}
              </Text>
            </Pressable>
          );
        }}
      />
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

  label: {
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 1.5,
  },

  value: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: "900",
  },

  btn: {
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
  },

  btnText: { color: "#fff", fontSize: 15, fontWeight: "900" },

  btnOutline: {
    marginTop: 10,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
  },

  btnOutlineText: { fontSize: 15, fontWeight: "900" },

  sectionTitle: { marginTop: 18, fontSize: 16, fontWeight: "900" },

  deviceCard: {
    marginTop: 12,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
});
