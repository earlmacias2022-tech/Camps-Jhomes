const API_BASE_URL = (
  import.meta.env.VITE_API_URL ??
  (import.meta.env.DEV ? 'http://localhost:3001' : '')
).replace(/\/$/, '');

async function sendRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    credentials: 'include',
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  });

  const data = response.status === 204 ? null : await response.json();
  if (!response.ok) throw new Error(data?.error || 'The day-tour request could not be completed.');
  return data;
}

export async function getPublicDayTours() {
  const data = await sendRequest('/api/day-tours');
  return data.options;
}

export async function getAdminDayTours() {
  const data = await sendRequest('/api/day-tours/admin');
  return data.options;
}

export async function updateDayTour(slug, values) {
  const data = await sendRequest(`/api/day-tours/${encodeURIComponent(slug)}`, {
    method: 'PATCH',
    body: JSON.stringify(values),
  });
  return data.option;
}
