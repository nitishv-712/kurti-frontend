import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

// Request interceptor
api.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const originalRequest = error.config;
    // Auto-refresh token on 401
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        await axios.post(`${API_BASE}/auth/refresh`, {}, { withCredentials: true });
        return api(originalRequest);
      } catch {
        // Redirect to login
        if (typeof window !== 'undefined') window.location.href = '/login';
      }
    }
    return Promise.reject(error.response?.data || error);
  }
);

// Auth API
export const authAPI = {
  register: (data: { name: string; email: string; phone?: string; password: string }) => api.post('/auth/register', data),
  login: (data: { email: string; password: string }) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data: { name?: string; phone?: string }) => api.put('/auth/profile', data),
};

// Product API
export const productAPI = {
  getAll: (params?: Record<string, string | number>) => api.get('/products', { params }),
  getBySlug: (slug: string) => api.get(`/products/${slug}`),
  getFeatured: () => api.get('/products/featured'),
  getNewArrivals: () => api.get('/products/new-arrivals'),
  getBestSellers: () => api.get('/products/best-sellers'),
};

// Order API
export const orderAPI = {
  create: (data: unknown) => api.post('/orders', data),
  getAll: (params?: Record<string, string | number>) => api.get('/orders', { params }),
  getById: (id: string) => api.get(`/orders/${id}`),
  cancel: (id: string, reason?: string) => api.put(`/orders/${id}/cancel`, { reason }),
};

// Cart API
export const cartAPI = {
  get: () => api.get('/cart'),
  add: (data: { productId: string; variant: { size: string; color: string }; quantity: number; price: number }) => api.post('/cart/add', data),
  update: (data: { productId: string; variant: { size: string }; quantity: number }) => api.put('/cart/update', data),
  remove: (data: { productId: string; variant: { size: string } }) => api.delete('/cart/remove', { data }),
  clear: () => api.delete('/cart/clear'),
};

// Review API
export const reviewAPI = {
  getByProduct: (productId: string, params?: Record<string, string | number>) => api.get(`/reviews/${productId}`, { params }),
  create: (data: { productId: string; rating: number; title?: string; body?: string }) => api.post('/reviews', data),
};

// Category API
export const categoryAPI = {
  getAll: () => api.get('/categories'),
  getBySlug: (slug: string) => api.get(`/categories/${slug}`),
};

// Search API
export const searchAPI = {
  search: (q: string, params?: Record<string, string | number>) => api.get('/search', { params: { q, ...params } }),
};

// Payment API
export const paymentAPI = {
  createRazorpayOrder: (amount: number) => api.post('/payments/razorpay/create', { amount }),
  verifyRazorpay: (data: { orderId: string; paymentId: string; signature: string }) => api.post('/payments/razorpay/verify', data),
  createStripeSession: (data: unknown) => api.post('/payments/stripe/create', data),
};

// Blog API
export const blogAPI = {
  getAll: (params?: Record<string, string | number>) => api.get('/blogs', { params }),
  getBySlug: (slug: string) => api.get(`/blogs/${slug}`),
};

export default api;
