const API_BASE = process.env.NEXT_PUBLIC_ORKIO_API_BASE_URL;

export function getToken() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem("orkio_token");
}

export function setToken(token) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem("orkio_token", token);
}

export function clearToken() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem("orkio_token");
}

export async function apiFetch(path, { method="GET", body, token } = {}) {
  if (!API_BASE) throw new Error("NEXT_PUBLIC_ORKIO_API_BASE_URL não definido");
  const headers = { "Content-Type": "application/json" };
  const t = token ?? getToken();
  if (t) headers["Authorization"] = `Bearer ${t}`;
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store"
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data?.error?.message || data?.message || `HTTP ${res.status}`;
    const err = new Error(msg);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export async function register({ tenant, email, name, password }) {
  return apiFetch("/api/auth/register", {
    method: "POST",
    body: { tenant, email, name, password }
  });
}

export async function login({ tenant, email, password }) {
  return apiFetch("/api/auth/login", {
    method: "POST",
    body: { tenant, email, password }
  });
}
