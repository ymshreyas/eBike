// import React, {
//   createContext,
//   useContext,
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
// } from "react";
// import { Alert, PermissionsAndroid, Platform } from "react-native";
// import type { Device } from "react-native-ble-plx";
// import { BleManager } from "react-native-ble-plx";

// type ConnectionStatus = "DISCONNECTED" | "SCANNING" | "CONNECTING" | "CONNECTED";

// type BluetoothContextType = {
//   isScanning: boolean;
//   devices: Device[];
//   connectedDevice: Device | null;
//   connectionStatus: ConnectionStatus;

//   startScan: () => Promise<void>;
//   stopScan: () => void;
//   connectToDevice: (device: Device) => Promise<void>;
//   disconnectDevice: () => Promise<void>;
// };

// const BluetoothContext = createContext<BluetoothContextType | null>(null);

// export function BluetoothProvider({ children }: { children: React.ReactNode }) {
//   const managerRef = useRef<BleManager | null>(null);
//   const [unnamedCount, setUnnamedCount] = useState(0);
//   const [isScanning, setIsScanning] = useState(false);
//   const [devices, setDevices] = useState<Device[]>([]);
//   const [connectedDevice, setConnectedDevice] = useState<Device | null>(null);
//   const [connectionStatus, setConnectionStatus] =
//     useState<ConnectionStatus>("DISCONNECTED");

//   // ✅ Create BLE manager ONCE
//   useEffect(() => {
//     managerRef.current = new BleManager();

//     return () => {
//       managerRef.current?.destroy();
//       managerRef.current = null;
//     };
//   }, []);

//   // ✅ Always access latest BLE manager inside functions
//   function getManager() {
//     const manager = managerRef.current;
//     if (!manager) {
//       Alert.alert("Bluetooth not ready", "BLE manager is not initialized yet.");
//       throw new Error("BLE Manager not ready");
//     }
//     return manager;
//   }

//   // ✅ Update device if already in list (RSSI/name updates)
//   function upsertDevice(newDevice: Device) {
//     setDevices((prev) => {
//       const idx = prev.findIndex((d) => d.id === newDevice.id);

//       if (idx !== -1) {
//         const copy = [...prev];
//         copy[idx] = newDevice;
//         return copy;
//       }

//       return [newDevice, ...prev];
//     });
//   }

//   async function requestAndroidPermissions() {
//     if (Platform.OS !== "android") return true;

//     try {
//       // Android 12+ (API 31+)
//       if (Platform.Version >= 31) {
//         const scan = await PermissionsAndroid.request(
//           PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN
//         );
//         const connect = await PermissionsAndroid.request(
//           PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT
//         );

//         return (
//           scan === PermissionsAndroid.RESULTS.GRANTED &&
//           connect === PermissionsAndroid.RESULTS.GRANTED
//         );
//       }

//       // Android <= 11 requires location permission for scanning
//       const location = await PermissionsAndroid.request(
//         PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
//       );

//       return location === PermissionsAndroid.RESULTS.GRANTED;
//     } catch {
//       return false;
//     }
//   }

//   function stopScan() {
//     try {
//       const manager = getManager();
//       manager.stopDeviceScan();
//     } catch {
//       // ignore
//     }

//     setIsScanning(false);
//     setConnectionStatus((prev) => (prev === "CONNECTED" ? prev : "DISCONNECTED"));
//   }

//   async function startScan() {
//     let manager: BleManager;
//     setUnnamedCount(0);
//     try {
//       manager = getManager();
//     } catch {
//       return;
//     }

//     // ✅ Confirm button is working
//     console.log("✅ Scan pressed");

//     // Stop previous scan if any
//     stopScan();

//     const ok = await requestAndroidPermissions();
//     if (!ok) {
//       Alert.alert(
//         "Permission required",
//         "Bluetooth permission is required to scan devices."
//       );
//       return;
//     }

//     // ✅ Bluetooth state check
//     const state = await manager.state();
//     console.log("Bluetooth state:", state);

//     if (state !== "PoweredOn") {
//       Alert.alert("Bluetooth is Off", "Please turn ON Bluetooth and try again.");
//       setIsScanning(false);
//       setConnectionStatus("DISCONNECTED");
//       return;
//     }

//     setDevices([]);
//     setIsScanning(true);
//     setConnectionStatus("SCANNING");

//     manager.startDeviceScan(null, { allowDuplicates: false }, (error, device) => {
//       if (error) {
//         setIsScanning(false);
//         setConnectionStatus("DISCONNECTED");
//         Alert.alert("Scan error", error.message);
//         return;
//       }

//       if (device) {
//         console.log("FOUND:", device.id, device.name, device.rssi);

//         if (device.name && device.name.trim().length > 0) {
//           upsertDevice(device);
//         } else {
//           setUnnamedCount((c) => c + 1);
//         }
      
//       }
//     });

//     // Auto stop after 15 seconds
//     setTimeout(() => {
//       stopScan();
//     }, 20000);
//   }

//   async function connectToDevice(device: Device) {
//     let manager: BleManager;

//     try {
//       manager = getManager();
//     } catch {
//       return;
//     }

//     try {
//       stopScan();
//       setConnectionStatus("CONNECTING");

//       const connected = await manager.connectToDevice(device.id, {
//         timeout: 12000,
//       });

//       await connected.discoverAllServicesAndCharacteristics();

//       setConnectedDevice(connected);
//       setConnectionStatus("CONNECTED");
//     } catch (e: any) {
//       setConnectedDevice(null);
//       setConnectionStatus("DISCONNECTED");
//       Alert.alert("Connection error", e?.message ?? "Failed to connect");
//     }
//   }

//   async function disconnectDevice() {
//     let manager: BleManager;

//     try {
//       manager = getManager();
//     } catch {
//       return;
//     }

//     if (!connectedDevice) return;

//     try {
//       await manager.cancelDeviceConnection(connectedDevice.id);
//     } catch {
//       // ignore
//     }

//     setConnectedDevice(null);
//     setConnectionStatus("DISCONNECTED");
//   }

//   const value = useMemo(
//     () => ({
//       isScanning,
//       devices,
//       connectedDevice,
//       connectionStatus,
//       startScan,
//       stopScan,
//       connectToDevice,
//       disconnectDevice,
//     }),
//     [isScanning, devices, connectedDevice, connectionStatus]
//   );

//   return (
//     <BluetoothContext.Provider value={value}>
//       {children}
//     </BluetoothContext.Provider>
//   );
// }

// export function useBluetooth() {
//   const ctx = useContext(BluetoothContext);
//   if (!ctx) throw new Error("useBluetooth must be used inside BluetoothProvider");
//   return ctx;
// }
import { Buffer } from "buffer";
import Constants from "expo-constants";
import React, {
  createContext,
  useContext,
  useEffect,
  useCallback,
  useMemo,
  useRef,
  useState,
} from "react";
import { Alert, PermissionsAndroid, Platform } from "react-native";
import type { Characteristic, Device, Subscription } from "react-native-ble-plx";
import { BleManager } from "react-native-ble-plx";

type BleConfig = {
  serviceUuid: string;
  telemetryCharUuid: string;
  commandCharUuid: string;
};

function getBleConfig(): BleConfig {
  // app.json -> expo.extra.ble
  const extra: any = Constants.expoConfig?.extra;
  const ble = extra?.ble;

  const serviceUuid = ble?.serviceUuid;
  const telemetryCharUuid = ble?.telemetryCharUuid;
  const commandCharUuid = ble?.commandCharUuid;

  if (
    typeof serviceUuid !== "string" ||
    typeof telemetryCharUuid !== "string" ||
    typeof commandCharUuid !== "string"
  ) {
    throw new Error("Missing BLE UUID config (expo.extra.ble)");
  }

  return { serviceUuid, telemetryCharUuid, commandCharUuid };
}

type ConnectionStatus = "DISCONNECTED" | "SCANNING" | "CONNECTING" | "CONNECTED";

export type Telemetry = {
  speed: number;
  batteryV: number;
  batteryPct: number;
  temperature: number;
  cadence: number;
  power: number;
  brake: number;
};

type BluetoothContextType = {
  isScanning: boolean;
  devices: Device[];
  connectedDevice: Device | null;
  connectionStatus: ConnectionStatus;
  telemetry: Telemetry;

  startScan: () => Promise<void>;
  stopScan: () => void;
  connectToDevice: (device: Device) => Promise<void>;
  disconnectDevice: () => Promise<void>;
  sendCommand: (cmd: string, val: number) => Promise<void>;
};

const BluetoothContext = createContext<BluetoothContextType | null>(null);

export function BluetoothProvider({ children }: { children: React.ReactNode }) {
  const managerRef = useRef<BleManager | null>(null);
  const disconnectSubRef = useRef<Subscription | null>(null);

  const [isScanning, setIsScanning] = useState(false);
  const [devices, setDevices] = useState<Device[]>([]);
  const [connectedDevice, setConnectedDevice] = useState<Device | null>(null);
  const [connectionStatus, setConnectionStatus] =
    useState<ConnectionStatus>("DISCONNECTED");

  const [telemetry, setTelemetry] = useState<Telemetry>({
    speed: 0,
    batteryV: 0,
    batteryPct: 0,
    temperature: 0,
    cadence: 0,
    power: 0,
    brake: 0,
  });

  useEffect(() => {
    managerRef.current = new BleManager();
    return () => {
      disconnectSubRef.current?.remove();
      disconnectSubRef.current = null;
      managerRef.current?.destroy();
      managerRef.current = null;
    };
  }, []);

  function getManager() {
    const m = managerRef.current;
    if (!m) throw new Error("BLE Manager not ready");
    return m;
  }

  const upsertDevice = useCallback((newDevice: Device) => {
    setDevices((prev) => {
      const idx = prev.findIndex((d) => d.id === newDevice.id);
      if (idx !== -1) {
        const copy = [...prev];
        copy[idx] = newDevice;
        return copy;
      }
      return [newDevice, ...prev];
    });
  }, []);

  async function requestPermissions() {
    if (Platform.OS !== "android") return true;

    if (Platform.Version >= 31) {
      const scan = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN
      );
      const connect = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT
      );
      return (
        scan === PermissionsAndroid.RESULTS.GRANTED &&
        connect === PermissionsAndroid.RESULTS.GRANTED
      );
    }

    const loc = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
    );
    return loc === PermissionsAndroid.RESULTS.GRANTED;
  }

  const stopScan = useCallback(() => {
    try {
      getManager().stopDeviceScan();
    } catch {}
    setIsScanning(false);
  }, []);

  const startScan = useCallback(async () => {
    const manager = getManager();

    stopScan();
    const ok = await requestPermissions();
    if (!ok) {
      Alert.alert("Permission required", "Bluetooth permission required.");
      return;
    }

    const state = await manager.state();
    if (state !== "PoweredOn") {
      Alert.alert("Bluetooth Off", "Turn on Bluetooth first.");
      return;
    }

    setDevices([]);
    setIsScanning(true);
    setConnectionStatus("SCANNING");

    manager.startDeviceScan(null, { allowDuplicates: false }, (error, device) => {
      if (error) {
        stopScan();
        return;
      }

      if (device?.name && device.name.trim().length > 0) {
        upsertDevice(device);
      }
    });

    setTimeout(stopScan, 15000);
  }, [stopScan, upsertDevice]);

  const connectToDevice = useCallback(async (device: Device) => {
    const manager = getManager();

    try {
      stopScan();
      setConnectionStatus("CONNECTING");

      disconnectSubRef.current?.remove();
      disconnectSubRef.current = null;

      const d = await manager.connectToDevice(device.id);
      await d.discoverAllServicesAndCharacteristics();

      setConnectedDevice(d);
      setConnectionStatus("CONNECTED");

      disconnectSubRef.current = manager.onDeviceDisconnected(d.id, () => {
        setConnectedDevice(null);
        setConnectionStatus("DISCONNECTED");
      });

      subscribeTelemetry(d);
    } catch (e: any) {
      Alert.alert("Connect error", e?.message);
      setConnectionStatus("DISCONNECTED");
    }
  }, [stopScan]);

  function subscribeTelemetry(device: Device) {
    let cfg: BleConfig;
    try {
      cfg = getBleConfig();
    } catch {
      Alert.alert(
        "BLE not configured",
        "Set expo.extra.ble UUIDs in app.json, then rebuild the dev client."
      );
      return;
    }

    device.monitorCharacteristicForService(
      cfg.serviceUuid,
      cfg.telemetryCharUuid,
      (error: any, char: Characteristic | null) => {
        if (error || !char?.value) return;

        try {
          const jsonStr = Buffer.from(char.value, "base64").toString("utf-8");
          const data = JSON.parse(jsonStr);

          setTelemetry({
            speed: data.speed_kph ?? 0,
            batteryV: data.bat_v ?? 0,
            batteryPct: data.bat_pct ?? 0,
            temperature: data.temp_c ?? 0,
            cadence: data.cad_rpm ?? 0,
            power: data.power ?? 0,
            brake: data.brake ?? 0,
          });
        } catch {
          // ignore bad packet
        }
      }
    );
  }

  const sendCommand = useCallback(async (cmd: string, val: number) => {
    if (!connectedDevice) {
      console.log("❌ No device connected");
      return;
    }

    let cfg: BleConfig;
    try {
      cfg = getBleConfig();
    } catch {
      console.log("❌ BLE UUIDs not configured (expo.extra.ble)");
      return;
    }

    // Spec: power/brake are 0/1, throttle is 0-100 percentage
    if (cmd === "power" || cmd === "brake") {
      if (!(val === 0 || val === 1)) return;
    } else if (cmd === "throttle") {
      const n = Number(val);
      if (!Number.isFinite(n) || n < 0 || n > 100) return;
      val = Math.round(n);
    }

    const payload = JSON.stringify({ cmd, val });
    const base64 = Buffer.from(payload, "utf-8").toString("base64");

    console.log("📤 BLE CMD:", payload);

    try {
      await connectedDevice.writeCharacteristicWithoutResponseForService(
        cfg.serviceUuid,
        cfg.commandCharUuid,
        base64
      );
      console.log("✅ Sent to device");
    } catch (e) {
      console.log("❌ BLE write failed", e);
    }
  }, [connectedDevice]);

  const disconnectDevice = useCallback(async () => {
    if (!connectedDevice) return;

    try {
      await getManager().cancelDeviceConnection(connectedDevice.id);
    } catch {}

    disconnectSubRef.current?.remove();
    disconnectSubRef.current = null;

    setConnectedDevice(null);
    setConnectionStatus("DISCONNECTED");
  }, [connectedDevice]);

  const value = useMemo(
    () => ({
      isScanning,
      devices,
      connectedDevice,
      connectionStatus,
      telemetry,
      startScan,
      stopScan,
      connectToDevice,
      disconnectDevice,
      sendCommand,
    }),
    [
      isScanning,
      devices,
      connectedDevice,
      connectionStatus,
      telemetry,
      startScan,
      stopScan,
      connectToDevice,
      disconnectDevice,
      sendCommand,
    ]
  );

  return (
    <BluetoothContext.Provider value={value}>
      {children}
    </BluetoothContext.Provider>
  );
}

export function useBluetooth() {
  const ctx = useContext(BluetoothContext);
  if (!ctx) throw new Error("useBluetooth must be used in provider");
  return ctx;
}  