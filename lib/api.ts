import axios from 'axios'
import type { SavedFlight } from '@prisma/client'
import type { TripWithAI } from './types'

const api = axios.create({ baseURL: '/api' })

export const tripsApi = {
  list: (): Promise<TripWithAI[]> => api.get('/trips').then(r => r.data),
  get: (id: string): Promise<TripWithAI> => api.get(`/trips/${id}`).then(r => r.data),
  create: (data: Record<string, unknown>): Promise<TripWithAI> => api.post('/trips', data).then(r => r.data),
  update: (id: string, data: Record<string, unknown>): Promise<TripWithAI> => api.patch(`/trips/${id}`, data).then(r => r.data),
  delete: (id: string) => api.delete(`/trips/${id}`),
}

export const flightsApi = {
  list: (): Promise<SavedFlight[]> => api.get('/flights').then(r => r.data),
  save: (data: Partial<SavedFlight>): Promise<SavedFlight> => api.post('/flights', data).then(r => r.data),
  update: (id: string, data: Partial<SavedFlight>): Promise<SavedFlight> => api.patch(`/flights/${id}`, data).then(r => r.data),
  delete: (id: string) => api.delete(`/flights/${id}`),
}

export const alertsApi = {
  list: (): Promise<SavedFlight[]> => api.get('/alerts').then(r => r.data),
  create: (data: Record<string, unknown>): Promise<SavedFlight> => api.post('/alerts', data).then(r => r.data),
  toggle: (id: string): Promise<SavedFlight> => api.patch(`/alerts/${id}/toggle`).then(r => r.data),
  delete: (id: string) => api.delete(`/alerts/${id}`),
}

export const llmApi = {
  generateItinerary: (trip: TripWithAI) => api.post('/llm/itinerary', { trip }).then(r => r.data),
}
