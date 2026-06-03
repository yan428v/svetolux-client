import type { ApiError } from "../types";

type ErrorBody = {
  error?: string;
  code?: string;
  details?: unknown;
};

export async function request<T>(url: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers ?? {}),
      },
    });
  } catch (err) {
    const message: string = err instanceof Error ? err.message : "Network error";
    const apiError: ApiError = { status: 0, code: "NETWORK_ERROR", message };
    throw apiError;
  }

  if (!response.ok) {
    let body: ErrorBody = {};
    try {
      body = (await response.json()) as ErrorBody;
    } catch {
      // ignore: response had no JSON body
    }
    const apiError: ApiError = {
      status: response.status,
      code: body.code ?? `HTTP_${response.status}`,
      message: body.error ?? response.statusText,
    };
    throw apiError;
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export const PRODUCT_API: string = import.meta.env.VITE_PRODUCT_API_URL ?? "http://localhost:3001";
export const ORDER_API: string = import.meta.env.VITE_ORDER_API_URL ?? "http://localhost:3002";
export const ADMIN_API: string = import.meta.env.VITE_ADMIN_API_URL ?? "http://localhost:3003";
