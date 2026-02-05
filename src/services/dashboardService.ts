import { apiClient } from './apiClient'
import type { AdminSummary, ForemanSummary } from '../types/dashboard'

export function getAdminSummary(): Promise<AdminSummary> {
  return apiClient.get<AdminSummary>('/api/dashboard/admin-summary')
}

export function getForemanSummary(userId: string): Promise<ForemanSummary> {
  return apiClient.get<ForemanSummary>(`/api/dashboard/foreman-summary?userId=${userId}`)
}
