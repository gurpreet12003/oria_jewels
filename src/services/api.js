import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
  timeout: 15000
})

// Attach JWT token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('oria_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export default api

export const AuthAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  me: () => api.get('/auth/me')
}

export const ProductAPI = {
  list: (params) => api.get('/products', { params }),
  get: (slug) => api.get(`/products/${slug}`)
}

export const CategoryAPI = {
  list: () => api.get('/categories')
}

export const SiteContentAPI = {
  get: () => api.get('/site-content')
}

export const CheckoutAPI = {
  createOrder: (data) => api.post('/checkout/create-order', data),
  verifyPayment: (data) => api.post('/checkout/verify-payment', data)
}
