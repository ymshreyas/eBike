import { Stack } from "expo-router";
import { AppProvider } from "../src/context/AppContext";
import { BluetoothProvider } from "../src/context/BluetoothContext";

export default function RootLayout() {
  return (
    <AppProvider>
      <BluetoothProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </BluetoothProvider>
    </AppProvider>
  );
}
