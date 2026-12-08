const API_BASE_URL = (
  import.meta.env.VITE_API_URL ??
  (import.meta.env.DEV ? 'http://localhost:3001' : '')
).replace(/\/$/, '');

async function fetchStatusEndpoint(path) {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      credentials: 'include',
    });
    const data = response.status === 204 ? null : await response.json();

    if (!response.ok) {
      return {
        ok: false,
        detail: data?.database || data?.error || `HTTP ${response.status}`,
      };
    }

    return {
      ok: true,
      detail: data?.database || data?.status || 'ok',
    };
  } catch {
    return {
      ok: false,
      detail: 'unreachable',
    };
  }
}

export async function getSystemStatus() {
  const [api, database] = await Promise.all([
    fetchStatusEndpoint('/api/health'),
    fetchStatusEndpoint('/api/health/db'),
  ]);

  return {
    api,
    database,
    checkedAt: new Date().toISOString(),
  };
}
