const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

export const apiClient = async (endpoint, options = {}) => {
  const { method = 'GET', body, headers = {}, ...customConfig } = options;

  const getToken = () => typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;
  const getRefreshToken = () => typeof window !== 'undefined' ? localStorage.getItem('refresh_token') : null;
  const getSessionKey = () => typeof window !== 'undefined' ? localStorage.getItem('session_key') : null;

  const defaultHeaders = {
    'Content-Type': 'application/json',
  };

  const sessionKey = getSessionKey();
  if (sessionKey) {
    defaultHeaders['X-Session-Key'] = sessionKey;
  }

  const config = {
    method,
    headers: {
      ...defaultHeaders,
      ...headers,
    },
    ...customConfig,
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  const makeRequest = (token) => {
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return fetch(`${API_URL}${endpoint}`, config);
  };

  let token = getToken();
  let response = await makeRequest(token);

  if (response.status === 401 && getRefreshToken()) {
    // Try to refresh token
    try {
      const refreshResponse = await fetch(`${API_URL}/token/refresh/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refresh: getRefreshToken() }),
      });

      if (refreshResponse.ok) {
        const refreshData = await refreshResponse.json();
        if (typeof window !== 'undefined') {
          localStorage.setItem('access_token', refreshData.access);
        }
        // Retry original request with new token
        token = refreshData.access;
        response = await makeRequest(token);
      } else {
        // Refresh failed, clear tokens
        if (typeof window !== 'undefined') {
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          window.dispatchEvent(new Event('auth:unauthorized'));
        }
      }
    } catch (error) {
      console.error('Token refresh failed:', error);
      if (typeof window !== 'undefined') {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.dispatchEvent(new Event('auth:unauthorized'));
      }
    }
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || 'API request failed');
  }

  return await response.json();
};
