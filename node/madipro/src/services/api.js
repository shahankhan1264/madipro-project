const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const getToken = () => {
  try {
    const auth = JSON.parse(localStorage.getItem('madipro-auth') || '{}');
    return auth?.state?.token || null;
  } catch {
    return null;
  }
};

const request = async (endpoint, options = {}) => {
  const token = getToken();
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${endpoint}`, { ...options, headers });
  const data = await res.json();

  if (!res.ok) {
    const err = new Error(data.message || 'Something went wrong');
    err.status = res.status;
    throw err;
  }
  return data;
};

// Multipart form (file upload)
const upload = async (endpoint, formData) => {
  const token = getToken();
  const headers = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${endpoint}`, { method: 'POST', headers, body: formData });
  const data = await res.json();
  if (!res.ok) {
    const err = new Error(data.message || 'Upload failed');
    err.status = res.status;
    throw err;
  }
  return data;
};

export const api = {
  get:    (url)          => request(url, { method: 'GET' }),
  post:   (url, body)    => request(url, { method: 'POST',   body: JSON.stringify(body) }),
  put:    (url, body)    => request(url, { method: 'PUT',    body: JSON.stringify(body) }),
  delete: (url)          => request(url, { method: 'DELETE' }),
  upload: (url, formData) => upload(url, formData),
};
