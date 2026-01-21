import axios from 'axios'
import api from './api'
import type { LoginCredentials, RegisterData, AuthResponse, User } from '@/types'

async function ensureCsrfToken(): Promise<void> {
  await axios.get('/sanctum/csrf-cookie', { withCredentials: true })
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    await ensureCsrfToken()
    const response = await api.post<AuthResponse>('/login', credentials)
    return response.data
  },

  async register(data: RegisterData): Promise<AuthResponse> {
    await ensureCsrfToken()
    const response = await api.post<AuthResponse>('/register', data)
    return response.data
  },

  async logout(): Promise<void> {
    await api.post('/logout')
  },

  async getUser(): Promise<User> {
    const response = await api.get<User>('/user')
    return response.data
  },
}
