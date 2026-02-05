export type EquipmentStatus = 'available' | 'in_use' | 'maintenance'

export type Equipment = {
  id: string
  name: string
  status: EquipmentStatus
  lastServiceDate: string
  description?: string
  model?: string
}

export type CreateEquipmentDTO = {
  name: string
  status: EquipmentStatus
  lastServiceDate: string
  description?: string
}

export type UpdateEquipmentDTO = Partial<CreateEquipmentDTO>
