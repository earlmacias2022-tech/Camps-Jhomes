const API_BASE_URL = (
  import.meta.env.VITE_API_URL ??
  (import.meta.env.DEV ? 'http://localhost:3001' : '')
).replace(/\/$/, '');

export function accommodationImageUrl(id, updatedAt, imageId = null) {
  const cacheVersion = updatedAt ? `?v=${encodeURIComponent(updatedAt)}` : '';
  const imagePath = imageId ? `images/${imageId}` : 'image';
  return `${API_BASE_URL}/api/accommodations/${id}/${imagePath}${cacheVersion}`;
}

function readImageAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Could not read that photo.'));
    reader.readAsDataURL(file);
  });
}

async function sendAccommodationRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    credentials: 'include',
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  });

  if (response.status === 204) return null;

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error('Accommodation service is not available right now.');
  }

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data?.error || 'The accommodation request could not be completed.');
  }
  return data;
}

export async function getPublicAccommodations() {
  const data = await sendAccommodationRequest('/api/accommodations');
  return data.accommodations;
}

export async function getAdminAccommodations() {
  const data = await sendAccommodationRequest('/api/accommodations/admin');
  return data.accommodations;
}

export async function createAccommodation(values) {
  const data = await sendAccommodationRequest('/api/accommodations', {
    method: 'POST',
    body: JSON.stringify(values),
  });
  return data.accommodation;
}

export async function updateAccommodation(id, values) {
  const data = await sendAccommodationRequest(`/api/accommodations/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(values),
  });
  return data.accommodation;
}

export async function setAccommodationActive(id, active) {
  const data = await sendAccommodationRequest(`/api/accommodations/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ active }),
  });
  return data.accommodation;
}

export function permanentlyDeleteAccommodation(id) {
  return sendAccommodationRequest(`/api/accommodations/${id}`, {
    method: 'DELETE',
  });
}

export async function uploadAccommodationImage(id, file) {
  const imageData = await readImageAsDataUrl(file);
  const data = await sendAccommodationRequest(`/api/accommodations/${id}/images`, {
    method: 'POST',
    body: JSON.stringify({ imageData }),
  });
  return data.image;
}

export function permanentlyDeleteAccommodationImage(accommodationId, imageId) {
  return sendAccommodationRequest(
    `/api/accommodations/${accommodationId}/images/${imageId}`,
    { method: 'DELETE' },
  );
}
