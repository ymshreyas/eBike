import { Stack } from "expo-router";
import { AuthProvider } from "../src/context/AuthContext";
import { AppProvider } from "../src/context/AppContext";
import { BluetoothProvider } from "../src/context/BluetoothContext";

export default function RootLayout() {
  return (
    <AuthProvider>
      <AppProvider>
        <BluetoothProvider>
          <Stack screenOptions={{ headerShown: false }} />
        </BluetoothProvider>
      </AppProvider>
    </AuthProvider>
  );
}
