import type { ApiError } from "../../../shared/src/types";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:9001";
const VISITOR_KEY = "whatif.visitorId";

export function visitorId() {
  return localStorage.getItem(VISITOR_KEY) ?? undefined;
}

export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");
  const currentVisitor = visitorId();
  if (currentVisitor) headers.set("X-Visitor-Id", currentVisitor);
  const response = await fetch(`${API_URL}${path}`, { ...options, headers });
  const nextVisitor = response.headers.get("X-Visitor-Id");
  if (nextVisitor) localStorage.setItem(VISITOR_KEY, nextVisitor);
  const body = response.status === 204 ? null : await response.json();
  if (!response.ok) {
    const error = body as ApiError;
    throw new Error(error.message || "Request failed.");
  }
  return body as T;
}
