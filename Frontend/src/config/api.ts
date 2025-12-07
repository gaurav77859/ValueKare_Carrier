/**
 * Frontend API Configuration
 * Centralizes all backend API calls and environment variables
 */

// Get API base URL from environment or use default
const API_BASE_URL = (import.meta.env as any).VITE_API_URL || 'http://localhost:5000/api/v1';

// API endpoints configuration
export const API_ENDPOINTS = {
  // Public endpoints
  public: {
    contact: {
      getInfo: () => `${API_BASE_URL}/public/contact`,
      submit: () => `${API_BASE_URL}/public/contact/submit`,
    },
    careers: {
      getAll: () => `${API_BASE_URL}/public/careers`,
      getById: (id: string) => `${API_BASE_URL}/public/careers/${id}`,
      applyForJob: () => `${API_BASE_URL}/public/applications`,
    },
    blogs: {
      getAll: () => `${API_BASE_URL}/public/blogs`,
      getById: (id: string) => `${API_BASE_URL}/public/blogs/${id}`,
      search: (query: string) => `${API_BASE_URL}/public/blogs/search?q=${query}`,
    },
    services: {
      getAll: () => `${API_BASE_URL}/public/services`,
      getById: (id: string) => `${API_BASE_URL}/public/services/${id}`,
    },
    solutions: {
      getAll: () => `${API_BASE_URL}/public/solutions`,
      getById: (id: string) => `${API_BASE_URL}/public/solutions/${id}`,
    },
    home: {
      getInfo: () => `${API_BASE_URL}/public/home`,
    },
    about: {
      getInfo: () => `${API_BASE_URL}/public/about`,
    },
    gallery: {
      getAll: () => `${API_BASE_URL}/public/gallery`,
    },
    clients: {
      getAll: () => `${API_BASE_URL}/public/clients`,
    },
  },

  // Authentication endpoints
  auth: {
    login: () => `${API_BASE_URL}/auth/login`,
    logout: () => `${API_BASE_URL}/auth/logout`,
    getProfile: () => `${API_BASE_URL}/auth/profile`,
    changePassword: () => `${API_BASE_URL}/auth/change-password`,
  },

  // Admin endpoints (protected)
  admin: {
    contact: {
      getAll: () => `${API_BASE_URL}/admin/contact`,
      update: (id: string) => `${API_BASE_URL}/admin/contact/${id}`,
    },
    applications: {
      getAll: () => `${API_BASE_URL}/admin/applications`,
      getById: (id: string) => `${API_BASE_URL}/admin/applications/${id}`,
      updateStatus: (id: string) => `${API_BASE_URL}/admin/applications/${id}/status`,
    },
    submissions: {
      getAll: () => `${API_BASE_URL}/admin/submissions`,
      getById: (id: string) => `${API_BASE_URL}/admin/submissions/${id}`,
      delete: (id: string) => `${API_BASE_URL}/admin/submissions/${id}`,
    },
  },

  // Health check
  health: () => `${API_BASE_URL}/health`,
};

/**
 * Generic API request function with error handling
 */
export async function apiRequest<T>(
  url: string,
  options: RequestInit & { timeout?: number } = {}
): Promise<{ data: T; status: number }> {
  const { timeout = 30000, ...requestOptions } = options;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      ...requestOptions,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...requestOptions.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || `API Error: ${response.status} ${response.statusText}`
      );
    }

    return { data: data.data || data, status: response.status };
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * API Service Functions
 */
export const api = {
  // Contact Service
  contact: {
    getInfo: async () => {
      return apiRequest(API_ENDPOINTS.public.contact.getInfo());
    },

    submit: async (formData: {
      name: string;
      email: string;
      phone?: string;
      company?: string;
      subject: string;
      message: string;
    }) => {
      return apiRequest(API_ENDPOINTS.public.contact.submit(), {
        method: 'POST',
        body: JSON.stringify(formData),
      });
    },
  },

  // Careers Service
  careers: {
    getAll: async (page = 1, limit = 10) => {
      const url = `${API_ENDPOINTS.public.careers.getAll()}?page=${page}&limit=${limit}`;
      return apiRequest(url);
    },

    getById: async (id: string) => {
      return apiRequest(API_ENDPOINTS.public.careers.getById(id));
    },

    applyForJob: async (formData: FormData) => {
      return apiRequest(API_ENDPOINTS.public.careers.applyForJob(), {
        method: 'POST',
        body: formData,
        headers: {
          // Don't set Content-Type for FormData, browser will set it automatically with boundary
        },
      });
    },
  },

  // Blogs Service
  blogs: {
    getAll: async (page = 1, limit = 10) => {
      const url = `${API_ENDPOINTS.public.blogs.getAll()}?page=${page}&limit=${limit}`;
      return apiRequest(url);
    },

    getById: async (id: string) => {
      return apiRequest(API_ENDPOINTS.public.blogs.getById(id));
    },

    search: async (query: string) => {
      return apiRequest(API_ENDPOINTS.public.blogs.search(query));
    },
  },

  // Services
  services: {
    getAll: async () => {
      return apiRequest(API_ENDPOINTS.public.services.getAll());
    },

    getById: async (id: string) => {
      return apiRequest(API_ENDPOINTS.public.services.getById(id));
    },
  },

  // Solutions
  solutions: {
    getAll: async () => {
      return apiRequest(API_ENDPOINTS.public.solutions.getAll());
    },

    getById: async (id: string) => {
      return apiRequest(API_ENDPOINTS.public.solutions.getById(id));
    },
  },

  // Home
  home: {
    getInfo: async () => {
      return apiRequest(API_ENDPOINTS.public.home.getInfo());
    },
  },

  // About
  about: {
    getInfo: async () => {
      return apiRequest(API_ENDPOINTS.public.about.getInfo());
    },
  },

  // Gallery
  gallery: {
    getAll: async () => {
      return apiRequest(API_ENDPOINTS.public.gallery.getAll());
    },
  },

  // Clients
  clients: {
    getAll: async () => {
      return apiRequest(API_ENDPOINTS.public.clients.getAll());
    },
  },

  // Health Check
  health: async () => {
    return apiRequest(API_ENDPOINTS.health());
  },
};

export default api;
