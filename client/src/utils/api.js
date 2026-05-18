const BASE_URL = 'http://127.0.0.1:5000/api';

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`HTTP ${res.status} ${text}`);
  }

  return res.json();
}

export const api = {
  chat: (payload) =>
    request('/chat', {
      method: 'POST',
      body: JSON.stringify(payload)
    })
};
