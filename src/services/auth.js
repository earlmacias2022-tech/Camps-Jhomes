const API_BASE_URL = (
  import.meta.env.VITE_API_URL ??
  (import.meta.env.DEV ? 'http://localhost:3001' : '')
).replace(/\/$/, '');

async function sendAuthRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  const contentType = response.headers.get('content-type') || '';

  if (response.status !== 204 && !contentType.includes('application/json')) {
    throw new Error(
      'Authentication is not available in this deployment yet.'
    );
  }

  const data = response.status === 204 ? null : await response.json();

  if (!response.ok) {
    throw new Error(data?.error || 'The request could not be completed.');
  }

  return data;
}

export async function loginAdmin({ email, password }) {
  const data = await sendAuthRequest('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

  if (data.user.role !== 'ADMIN') {
    try {
      await sendAuthRequest('/api/auth/logout', { method: 'POST' });
    } catch {
      // The role check still blocks access if the cleanup request fails.
    }

    throw new Error('This account does not have administrator access.');
  }

  return data.user;
}

export function checkAdminAccess() {
  return sendAuthRequest('/api/admin/access-check');
}

export function logoutAdmin() {
  return sendAuthRequest('/api/auth/logout', { method: 'POST' });
}
