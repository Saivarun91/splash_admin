/**
 * API utility functions for connecting to the backend
 * Backend endpoints are based on splash_backend structure
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

/**
 * Generic API fetch function
 */
async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  // Add authentication token if available
  // Backend uses authentication middleware - adjust based on your auth implementation
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('auth_token') || localStorage.getItem('token');
    if (token) {
      // Adjust based on your backend auth implementation
      config.headers.Authorization = `Bearer ${token}`;
      // Or if using session-based: config.credentials = 'include';
    }
  }

  try {
    const response = await fetch(url, config);
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || errorData.message || `API Error: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error('API Request failed:', error);
    throw error;
  }
}

/**
 * Dashboard API functions
 * Note: These endpoints may need to be created in the backend
 * For now, using placeholder endpoints that match backend structure
 */
export const dashboardAPI = {
  getStats: () => apiRequest('/probackendapp/api/admin/dashboard/stats'),
  getImageGenerationData: (timeRange = 'day') =>
    apiRequest(`/probackendapp/api/admin/dashboard/images?range=${timeRange}`),
};

/**
 * Organization API functions
 * Based on Organization model from splash_backend/organization/models.py
 */
export const organizationAPI = {
  getAll: () => apiRequest('/probackendapp/api/admin/organizations'),
  getById: (id) => apiRequest(`/probackendapp/api/admin/organizations/${id}`),
  create: (data) => apiRequest('/probackendapp/api/admin/organizations', { 
    method: 'POST', 
    body: JSON.stringify(data) 
  }),
  update: (id, data) =>
    apiRequest(`/probackendapp/api/admin/organizations/${id}`, { 
      method: 'PUT', 
      body: JSON.stringify(data) 
    }),
  delete: (id) => apiRequest(`/probackendapp/api/admin/organizations/${id}`, { 
    method: 'DELETE' 
  }),
};

/**
 * Subscription API functions
 * Based on Plan model from splash_backend/plans/models.py
 */
export const subscriptionAPI = {
  getAll: () => apiRequest('/probackendapp/api/admin/subscriptions'),
  getById: (id) => apiRequest(`/probackendapp/api/admin/subscriptions/${id}`),
  update: (id, data) =>
    apiRequest(`/probackendapp/api/admin/subscriptions/${id}`, { 
      method: 'PUT', 
      body: JSON.stringify(data) 
    }),
};

/**
 * Payment API functions
 * Note: Payment endpoints may need to be created in the backend
 */
export const paymentAPI = {
  getAll: () => apiRequest('/probackendapp/api/admin/payments'),
  getById: (id) => apiRequest(`/probackendapp/api/admin/payments/${id}`),
  getRevenue: () => apiRequest('/probackendapp/api/admin/payments/revenue'),
};

/**
 * Credits Usage API functions
 * Based on CreditLedger model from splash_backend/CREDITS/models.py
 * and OrgUsageSnapshotDaily from splash_backend/usage_tracking/models.py
 */
export const creditsAPI = {
  getUsage: () => apiRequest('/probackendapp/api/admin/credits/usage'),
  getByOrganization: (orgId) => apiRequest(`/probackendapp/api/admin/credits/usage/${orgId}`),
  getMonthlyUsage: () => apiRequest('/probackendapp/api/admin/credits/monthly'),
  getLedger: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/probackendapp/api/admin/credits/ledger?${queryString}`);
  },
};

/**
 * Image Generation History API functions
 * Based on recent history endpoints from splash_backend/probackendapp/urls.py
 */
export const imageHistoryAPI = {
  getAll: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/probackendapp/api/recent/images?${queryString}`);
  },
  getById: (id) => apiRequest(`/probackendapp/api/recent/images/${id}`),
  getHistory: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/probackendapp/api/recent/history?${queryString}`);
  },
  getProjectHistory: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/probackendapp/api/recent/project-history?${queryString}`);
  },
};

/**
 * Prompt Master API functions
 * Based on prompt endpoints from splash_backend/probackendapp/urls.py
 */
export const promptAPI = {
  getAll: () => apiRequest('/probackendapp/api/prompts/'),
  getById: (id) => apiRequest(`/probackendapp/api/prompts/${id}/`),
  create: (data) => apiRequest('/probackendapp/api/prompts/create/', { 
    method: 'POST', 
    body: JSON.stringify(data) 
  }),
  update: (id, data) =>
    apiRequest(`/probackendapp/api/prompts/${id}/update/`, { 
      method: 'PUT', 
      body: JSON.stringify(data) 
    }),
  delete: (id) => apiRequest(`/probackendapp/api/prompts/${id}/`, { 
    method: 'DELETE' 
  }),
  initialize: () => apiRequest('/probackendapp/api/prompts/initialize/', { 
    method: 'POST' 
  }),
};

/**
 * Projects API functions
 * Based on Project endpoints from splash_backend/probackendapp/urls.py
 */
export const projectAPI = {
  getAll: () => apiRequest('/probackendapp/api/projects/'),
  getById: (id) => apiRequest(`/probackendapp/api/projects/${id}/`),
  create: (data) => apiRequest('/probackendapp/api/projects/create/', { 
    method: 'POST', 
    body: JSON.stringify(data) 
  }),
  update: (id, data) => apiRequest(`/probackendapp/api/projects/${id}/update/`, { 
    method: 'PUT', 
    body: JSON.stringify(data) 
  }),
  delete: (id) => apiRequest(`/probackendapp/api/projects/${id}/delete/`, { 
    method: 'DELETE' 
  }),
};

/**
 * Users API functions
 * Based on User model from splash_backend/users/models.py
 */
export const userAPI = {
  getAll: () => apiRequest('/api/users/'),
  getById: (id) => apiRequest(`/api/users/${id}/`),
};

export default apiRequest;

