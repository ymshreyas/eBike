import Constants from "expo-constants";

export function getApiBaseUrl(): string {
  const extra: any = Constants.expoConfig?.extra;
  const baseUrl = extra?.apiBaseUrl;
  if (typeof baseUrl !== "string" || !baseUrl) {
    throw new Error("Missing expo.extra.apiBaseUrl in app.json");
  }
  return baseUrl.replace(/\/+$/, "");
}

