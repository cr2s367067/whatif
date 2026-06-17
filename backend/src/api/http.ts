import type { ApiError } from "../../../shared/src/types";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, X-Visitor-Id"
};

export function json(body: unknown, status = 200, headers: HeadersInit = {}) {
  return new Response(status === 204 ? null : JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      ...headers,
      "Content-Type": "application/json"
    }
  });
}

export function error(code: string, message: string, status = 400) {
  return json({ code, message } satisfies ApiError, status);
}

export function notFound(message = "Not found") {
  return error("not_found", message, 404);
}

export async function readJson<T>(request: Request): Promise<T> {
  try {
    return (await request.json()) as T;
  } catch {
    throw new Error("Request body must be valid JSON.");
  }
}
