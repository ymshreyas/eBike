import AsyncStorage from "@react-native-async-storage/async-storage";

export type Profile = {
  riderName: string;
  wheelSize: string;
  contactNumber: string;
  warrantyStatus: string;
  deviceType: "Standard" | "Pro";
};

const PROFILE_KEY = "EBIKE_PROFILE_V1";

export async function saveProfile(profile: Profile) {
  await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export async function getProfile(): Promise<Profile | null> {
  const raw = await AsyncStorage.getItem(PROFILE_KEY);
  if (!raw) return null;
  return JSON.parse(raw);
}

export async function clearProfile() {
  await AsyncStorage.removeItem(PROFILE_KEY);
}
