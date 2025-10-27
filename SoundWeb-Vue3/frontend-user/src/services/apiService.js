import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken')
      window.location.href = '/connexion'
    }
    return Promise.reject(error)
  }
)

class ApiService {
  static async loginUser(email, password) {
    try {
      const response = await apiClient.post('/api/login', { email, password })
      return response.data
    } catch (error) {
      throw this.handleError(error)
    }
  }

  static async registerUser(email, password) {
    try {
      const response = await apiClient.post('/api/register', { email, password })
      return response.data
    } catch (error) {
      throw this.handleError(error)
    }
  }

  static async getAllMusics() {
    try {
      const response = await apiClient.post('/api/getAllMusics')
      return response.data
    } catch (error) {
      throw this.handleError(error)
    }
  }

  static handleError(error) {
    if (error.response) {
      return error.response.data?.message || error.response.data?.error || 'Une erreur est survenue'
    } else if (error.request) {
      return 'Impossible de contacter le serveur'
    } else {
      return error.message || 'Une erreur est survenue'
    }
  }
}

export default ApiService
