import { API_URL } from "../config/env";

export class ApiError extends Error {
  constructor(message, status, body) {
    super(message);
    this.status = status;
    this.body = body;
  }
}

/** Small fetch wrapper: JSON in/out, timeout, consistent errors. */
export async function request(path, { method = "GET", body, signal, timeout = 15000 } = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeout);
  signal?.addEventListener("abort", () => ctrl.abort());

  try {
    const res = await fetch(`${API_URL}${path}`, {
      method,
      headers: { Accept: "application/json", ...(body ? { "Content-Type": "application/json" } : {}) },
      body: body ? JSON.stringify(body) : undefined,
      signal: ctrl.signal,
    });
    const data = res.status === 204 ? null : await res.json().catch(() => null);
    if (!res.ok) throw new ApiError(data?.message || `Request failed (${res.status})`, res.status, data);
    return data;
  } finally {
    clearTimeout(timer);
  }
}
