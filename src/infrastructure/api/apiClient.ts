const normalizeApiBase = (baseUrl: string): string => {
  const trimmed = baseUrl.replace(/\/+$/, '');
  return trimmed.endsWith('/api') ? trimmed : `${trimmed}/api`;
};

export const API_BASE = normalizeApiBase(import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001');

export const buildApiUrl = (path: string): string => `${API_BASE}${path}`;

export const apiFetch = async (path: string, options: RequestInit = {}): Promise<Response> => {
  const token = localStorage.getItem('fittrack_token');
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const res = await fetch(buildApiUrl(path), { ...options, headers });

  if (res.status === 401 || res.status === 403) {
    // Token invalid/expired — clear and force re-login
    localStorage.removeItem('fittrack_token');
    localStorage.removeItem('fittrack_user');
    window.location.href = '/login';
  }

  return res;
};
