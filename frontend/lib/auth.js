const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

export const loginUser = async ({ username, password }) => {
  const response = await fetch(`${API_URL}/token/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || 'Invalid username or password');
  }

  if (typeof window !== 'undefined') {
    localStorage.setItem('access_token', data.access);
    localStorage.setItem('refresh_token', data.refresh);
    localStorage.setItem('user', JSON.stringify({ username })); // Store minimal user data
  }

  return data;
};

export const registerUser = async ({ first_name, last_name, username, email, password1, password2 }) => {
  const response = await fetch(`${API_URL}/users/register/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ first_name, last_name, username, email, password1, password2 }),
  });

  const data = await response.json();

  if (!response.ok) {
    const errorMessages = typeof data === 'object' ? data : { detail: data.detail || 'Registration failed' };
    const message = errorMessages.detail || JSON.stringify(errorMessages);
    throw new Error(message);
  }

  return data;
};

export const logoutUser = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user');
    localStorage.removeItem('session_key');
  }
};

export const getAccessToken = () => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('access_token');
};

export const isAuthenticated = () => {
  return Boolean(getAccessToken());
};
