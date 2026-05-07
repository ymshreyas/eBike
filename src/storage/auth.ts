import AsyncStorage from "@react-native-async-storage/async-storage";

const TOKEN_KEY = "EBIKE_AUTH_TOKEN_V1";

export async function saveToken(token: string) {
  await AsyncStorage.setItem(TOKEN_KEY, token);
}

export async function getToken(): Promise<string | null> {
  return await AsyncStorage.getItem(TOKEN_KEY);
}

export async function clearToken() {
  await AsyncStorage.removeItem(TOKEN_KEY);
}

