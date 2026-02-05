import type { EquipmentStatus } from './equipment'

export type AdminSummary = {
  totalEquipment: number
  byStatus: Record<EquipmentStatus, number>
  pendingRentalRequests: number
  activeRentals: number
}

export type ForemanSummary = {
  myPendingRequests: number
  myActiveRentals: number
  recommendedEquipmentIds: string[]
}
