import { apiClient } from './apiClient'
import type {
  CreateEquipmentDTO,
  Equipment,
  EquipmentStatus,
  UpdateEquipmentDTO,
} from '../types/equipment'

export type ListEquipmentParams = {
  search?: string
  status?: EquipmentStatus | 'all'
}

export function listEquipment(params?: ListEquipmentParams): Promise<Equipment[]> {
  const searchParams = new URLSearchParams()

  if (params?.search) searchParams.set('search', params.search)
  if (params?.status && params.status !== 'all') searchParams.set('status', params.status)

  const queryString = searchParams.toString()
  return apiClient.get<Equipment[]>(`/api/equipment${queryString ? `?${queryString}` : ''}`)
}

export function getEquipment(id: string): Promise<Equipment> {
  return apiClient.get<Equipment>(`/api/equipment/${id}`)
}

export function createEquipment(dto: CreateEquipmentDTO): Promise<Equipment> {
  return apiClient.post<Equipment, CreateEquipmentDTO>('/api/equipment', dto)
}

export function updateEquipment(id: string, dto: UpdateEquipmentDTO): Promise<Equipment> {
  return apiClient.put<Equipment, UpdateEquipmentDTO>(`/api/equipment/${id}`, dto)
}

export function deleteEquipment(id: string): Promise<void> {
  return apiClient.delete<void>(`/api/equipment/${id}`)
}
