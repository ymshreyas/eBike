import { getApiBaseUrl } from "./config";

export type ApiError =
  | { kind: "network"; message: string }
  | { kind: "http"; status: number; body: any };

async function readJsonSafe(res: Response) {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

export async function apiFetch<T>(
  path: string,
  opts?: {
    method?: string;
    token?: string | null;
    body?: any;
  }
): Promise<T> {
  const baseUrl = getApiBaseUrl();
  const url = `${baseUrl}${path.startsWith("/") ? "" : "/"}${path}`;

  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  if (opts?.token) headers.Authorization = `Bearer ${opts.token}`;
  if (opts?.body !== undefined) headers["Content-Type"] = "application/json";

  let res: Response;
  try {
    res = await fetch(url, {
      method: opts?.method || (opts?.body !== undefined ? "POST" : "GET"),
      headers,
      body: opts?.body !== undefined ? JSON.stringify(opts.body) : undefined,
    });
  } catch (e: any) {
    throw { kind: "network", message: e?.message ?? "Network error" } satisfies ApiError;
  }

  const body = await readJsonSafe(res);
  if (!res.ok) {
    throw { kind: "http", status: res.status, body } satisfies ApiError;
  }

  return body as T;
}

