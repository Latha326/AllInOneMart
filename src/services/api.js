
const API_BASE_URL = 'http://127.0.0.1:8000';

// Retrieve saved authentication token
export function getStoredToken() {
  return (
    localStorage.getItem('allinone-token') ||
    sessionStorage.getItem('allinone-token')
  );
}

// Remove authentication information
export function clearAuthData() {
  localStorage.removeItem('allinone-token');
  sessionStorage.removeItem('allinone-token');

  localStorage.removeItem('allinone-user');
  sessionStorage.removeItem('allinone-user');
}

// Common API response handling
async function handleResponse(response) {
  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    let message = 'Something went wrong. Please try again.';

    if (typeof result.detail === 'string') {
      message = result.detail;
    } else if (Array.isArray(result.detail)) {
      message = result.detail
        .map((item) => item.msg)
        .filter(Boolean)
        .join(', ');
    } else if (result.message) {
      message = result.message;
    }

    const error = new Error(message);
    error.status = response.status;

    throw error;
  }

  return result;
}

// JSON-based API request
export async function apiRequest(
  endpoint,
  method = 'GET',
  data = null,
  token = null
) {
  const headers = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    headers,
    body: data ? JSON.stringify(data) : null,
  });

  return await handleResponse(response);
}

// OAuth2 form-based API request
export async function apiFormRequest(
  endpoint,
  formData,
  token = null
) {
  const headers = {
    'Content-Type': 'application/x-www-form-urlencoded',
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'POST',
    headers,
    body: new URLSearchParams(formData),
  });

  return await handleResponse(response);
}

// Validate saved JWT token with backend
export async function validateToken() {
  const token = getStoredToken();

  if (!token) {
    return null;
  }

  try {
    const customer = await apiRequest(
      '/auth/me',
      'GET',
      null,
      token
    );

    return customer;
  } catch (error) {
    // Invalid or expired token
    if (error.status === 401 || error.status === 403) {
      clearAuthData();
    }

    throw error;
  }
}
