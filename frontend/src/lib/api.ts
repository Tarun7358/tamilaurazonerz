export const API_URL = (import.meta.env.VITE_API_URL || 'https://46-232-234-128.sslip.io/aux-api').replace(/\/+$/, '');

export function getToken(): string {
  try {
    return localStorage.getItem('aux_token') || '';
  } catch {
    return '';
  }
}

export function setToken(token: string) {
  try {
    if (token) localStorage.setItem('aux_token', token);
    else localStorage.removeItem('aux_token');
  } catch {
    // ignore storage errors
  }
}

export async function api<T = any>(path: string, opts: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((opts.headers as Record<string, string>) || {}),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, {
    ...opts,
    headers,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data as T;
}
