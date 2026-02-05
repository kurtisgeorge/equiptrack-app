import { http, HttpResponse } from 'msw'
import type { Session } from '../types/auth'
import type { AdminSummary, ForemanSummary } from '../types/dashboard'
import type { CreateEquipmentDTO, Equipment, UpdateEquipmentDTO } from '../types/equipment'
import type {
  CreateRentalRequestDTO,
  Rental,
  RentalDetail,
  RentalStatus,
  RentalStatusEvent,
  UpdateRentalStatusDTO,
} from '../types/rental'

type MockUser = {
  id: string
  name: string
  email: string
  role: 'admin' | 'foreman'
}

const users: MockUser[] = [
  { id: 'admin-1', name: 'Avery Sloan', email: 'avery@equptrack.io', role: 'admin' },
  { id: 'foreman-1', name: 'Jordan Vega', email: 'jordan@equptrack.io', role: 'foreman' },
  { id: 'foreman-2', name: 'Samir Patel', email: 'samir@equptrack.io', role: 'foreman' },
]

let equipmentDb: Equipment[] = [
  { id: 'eq-1', name: 'Mini Excavator E35', status: 'available', lastServiceDate: '2025-11-12', model: 'Bobcat E35' },
  { id: 'eq-2', name: 'Wheel Loader 244L', status: 'in_use', lastServiceDate: '2025-10-02', model: 'John Deere 244L' },
  { id: 'eq-3', name: 'Scissor Lift 26ft', status: 'maintenance', lastServiceDate: '2025-12-01', model: 'Genie GS-2632' },
  { id: 'eq-4', name: 'Crawler Dozer D2', status: 'available', lastServiceDate: '2025-09-20', model: 'CAT D2' },
  { id: 'eq-5', name: 'Backhoe Loader 420', status: 'available', lastServiceDate: '2025-11-28', model: 'CAT 420' },
  { id: 'eq-6', name: 'Skid Steer S66', status: 'in_use', lastServiceDate: '2025-10-14', model: 'Bobcat S66' },
  { id: 'eq-7', name: 'Compactor CS12', status: 'available', lastServiceDate: '2025-08-18', model: 'CAT CS12 GC' },
  { id: 'eq-8', name: 'Forklift FL-20', status: 'maintenance', lastServiceDate: '2025-11-05', model: 'Toyota 8FGCU20' },
  { id: 'eq-9', name: 'Concrete Mixer MX-9', status: 'available', lastServiceDate: '2025-10-30', model: 'Multiquip MC94' },
  { id: 'eq-10', name: 'Telehandler TH-3510', status: 'available', lastServiceDate: '2025-07-11', model: 'JCB 531-70' },
  { id: 'eq-11', name: 'Dump Truck DT-12', status: 'in_use', lastServiceDate: '2025-09-03', model: 'Mack Granite' },
  { id: 'eq-12', name: 'Trencher TRX-16', status: 'available', lastServiceDate: '2025-12-15', model: 'Ditch Witch RT45' },
  { id: 'eq-13', name: 'Boom Lift Z-45', status: 'available', lastServiceDate: '2025-11-10', model: 'Genie Z-45/25J' },
  { id: 'eq-14', name: 'Plate Compactor PC-80', status: 'available', lastServiceDate: '2025-12-20', model: 'Wacker Neuson VP1550' },
]

let rentalsDb: Rental[] = [
  {
    id: 'rent-1',
    equipmentId: 'eq-2',
    equipmentName: 'Wheel Loader 244L',
    requestedBy: 'foreman-1',
    requestedByName: 'Jordan Vega',
    status: 'active',
    startDate: '2026-01-28',
    endDate: '2026-02-10',
    createdAt: '2026-01-24T10:15:00.000Z',
    updatedAt: '2026-01-25T12:00:00.000Z',
  },
  {
    id: 'rent-2',
    equipmentId: 'eq-6',
    equipmentName: 'Skid Steer S66',
    requestedBy: 'foreman-2',
    requestedByName: 'Samir Patel',
    status: 'active',
    startDate: '2026-01-30',
    endDate: '2026-02-08',
    notes: 'Site prep for block C',
    createdAt: '2026-01-21T09:00:00.000Z',
    updatedAt: '2026-01-22T08:05:00.000Z',
  },
  {
    id: 'rent-3',
    equipmentId: 'eq-11',
    equipmentName: 'Dump Truck DT-12',
    requestedBy: 'foreman-1',
    requestedByName: 'Jordan Vega',
    status: 'active',
    startDate: '2026-01-27',
    endDate: '2026-02-05',
    createdAt: '2026-01-20T13:20:00.000Z',
    updatedAt: '2026-01-21T11:20:00.000Z',
  },
  {
    id: 'rent-4',
    equipmentId: 'eq-5',
    equipmentName: 'Backhoe Loader 420',
    requestedBy: 'foreman-2',
    requestedByName: 'Samir Patel',
    status: 'pending',
    startDate: '2026-02-08',
    endDate: '2026-02-14',
    createdAt: '2026-02-03T08:00:00.000Z',
    updatedAt: '2026-02-03T08:00:00.000Z',
  },
  {
    id: 'rent-5',
    equipmentId: 'eq-10',
    equipmentName: 'Telehandler TH-3510',
    requestedBy: 'foreman-1',
    requestedByName: 'Jordan Vega',
    status: 'pending',
    startDate: '2026-02-09',
    endDate: '2026-02-11',
    notes: 'Steel framing support',
    createdAt: '2026-02-02T15:30:00.000Z',
    updatedAt: '2026-02-02T15:30:00.000Z',
  },
  {
    id: 'rent-6',
    equipmentId: 'eq-4',
    equipmentName: 'Crawler Dozer D2',
    requestedBy: 'foreman-1',
    requestedByName: 'Jordan Vega',
    status: 'returned',
    startDate: '2026-01-10',
    endDate: '2026-01-18',
    createdAt: '2026-01-07T09:10:00.000Z',
    updatedAt: '2026-01-18T17:00:00.000Z',
  },
  {
    id: 'rent-7',
    equipmentId: 'eq-7',
    equipmentName: 'Compactor CS12',
    requestedBy: 'foreman-2',
    requestedByName: 'Samir Patel',
    status: 'returned',
    startDate: '2026-01-05',
    endDate: '2026-01-12',
    createdAt: '2026-01-02T12:00:00.000Z',
    updatedAt: '2026-01-12T18:45:00.000Z',
  },
  {
    id: 'rent-8',
    equipmentId: 'eq-9',
    equipmentName: 'Concrete Mixer MX-9',
    requestedBy: 'foreman-1',
    requestedByName: 'Jordan Vega',
    status: 'rejected',
    startDate: '2026-01-29',
    endDate: '2026-02-01',
    notes: 'Duplicate request',
    createdAt: '2026-01-26T16:00:00.000Z',
    updatedAt: '2026-01-27T08:20:00.000Z',
  },
  {
    id: 'rent-9',
    equipmentId: 'eq-12',
    equipmentName: 'Trencher TRX-16',
    requestedBy: 'foreman-2',
    requestedByName: 'Samir Patel',
    status: 'pending',
    startDate: '2026-02-12',
    endDate: '2026-02-15',
    createdAt: '2026-02-04T09:25:00.000Z',
    updatedAt: '2026-02-04T09:25:00.000Z',
  },
]

const rentalTimelineDb: Record<string, RentalStatusEvent[]> = {
  'rent-1': [
    { label: 'Requested', at: '2026-01-24T10:15:00.000Z' },
    { label: 'Approved', at: '2026-01-25T12:00:00.000Z' },
  ],
  'rent-2': [
    { label: 'Requested', at: '2026-01-21T09:00:00.000Z' },
    { label: 'Approved', at: '2026-01-22T08:05:00.000Z' },
  ],
  'rent-3': [
    { label: 'Requested', at: '2026-01-20T13:20:00.000Z' },
    { label: 'Approved', at: '2026-01-21T11:20:00.000Z' },
  ],
  'rent-4': [{ label: 'Requested', at: '2026-02-03T08:00:00.000Z' }],
  'rent-5': [{ label: 'Requested', at: '2026-02-02T15:30:00.000Z' }],
  'rent-6': [
    { label: 'Requested', at: '2026-01-07T09:10:00.000Z' },
    { label: 'Approved', at: '2026-01-08T08:15:00.000Z' },
    { label: 'Returned', at: '2026-01-18T17:00:00.000Z' },
  ],
  'rent-7': [
    { label: 'Requested', at: '2026-01-02T12:00:00.000Z' },
    { label: 'Approved', at: '2026-01-03T09:00:00.000Z' },
    { label: 'Returned', at: '2026-01-12T18:45:00.000Z' },
  ],
  'rent-8': [
    { label: 'Requested', at: '2026-01-26T16:00:00.000Z' },
    { label: 'Rejected', at: '2026-01-27T08:20:00.000Z' },
  ],
  'rent-9': [{ label: 'Requested', at: '2026-02-04T09:25:00.000Z' }],
}

function countEquipmentByStatus() {
  return equipmentDb.reduce(
    (acc, item) => {
      acc[item.status] += 1
      return acc
    },
    {
      available: 0,
      in_use: 0,
      maintenance: 0,
    },
  )
}

function nowIso() {
  return new Date().toISOString()
}

export const handlers = [
  http.post('*/api/auth/login', async ({ request }) => {
    const payload = (await request.json()) as { role?: 'admin' | 'foreman' }

    if (!payload.role) {
      return HttpResponse.json({ message: 'Role is required.' }, { status: 400 })
    }

    const user = users.find((entry) => entry.role === payload.role)

    if (!user) {
      return HttpResponse.json({ message: 'User not found for role.' }, { status: 404 })
    }

    const session: Session = {
      token: `mock-token-${user.role}`,
      user,
    }

    return HttpResponse.json(session, { status: 200 })
  }),

  http.get('*/api/dashboard/admin-summary', () => {
    const byStatus = countEquipmentByStatus()

    const response: AdminSummary = {
      totalEquipment: equipmentDb.length,
      byStatus,
      pendingRentalRequests: rentalsDb.filter((rental) => rental.status === 'pending').length,
      activeRentals: rentalsDb.filter((rental) => rental.status === 'active').length,
    }

    return HttpResponse.json(response)
  }),

  http.get('*/api/dashboard/foreman-summary', ({ request }) => {
    const url = new URL(request.url)
    const userId = url.searchParams.get('userId')

    if (!userId) {
      return HttpResponse.json({ message: 'userId is required.' }, { status: 400 })
    }

    const response: ForemanSummary = {
      myPendingRequests: rentalsDb.filter(
        (rental) => rental.requestedBy === userId && rental.status === 'pending',
      ).length,
      myActiveRentals: rentalsDb.filter(
        (rental) => rental.requestedBy === userId && rental.status === 'active',
      ).length,
      recommendedEquipmentIds: equipmentDb
        .filter((equipment) => equipment.status === 'available')
        .slice(0, 4)
        .map((equipment) => equipment.id),
    }

    return HttpResponse.json(response)
  }),

  http.get('*/api/equipment', ({ request }) => {
    const url = new URL(request.url)
    const search = url.searchParams.get('search')?.toLowerCase().trim() ?? ''
    const status = url.searchParams.get('status') as Equipment['status'] | null

    const filtered = equipmentDb.filter((item) => {
      const matchesSearch = search.length === 0 || item.name.toLowerCase().includes(search)
      const matchesStatus = !status || item.status === status
      return matchesSearch && matchesStatus
    })

    return HttpResponse.json(filtered)
  }),

  http.get('*/api/equipment/:id', ({ params }) => {
    const id = String(params.id)
    const equipment = equipmentDb.find((item) => item.id === id)

    if (!equipment) {
      return HttpResponse.json({ message: 'Equipment not found.' }, { status: 404 })
    }

    return HttpResponse.json(equipment)
  }),

  http.post('*/api/equipment', async ({ request }) => {
    const payload = (await request.json()) as CreateEquipmentDTO

    if (!payload.name?.trim()) {
      return HttpResponse.json({ message: 'Equipment name is required.' }, { status: 400 })
    }

    const newEquipment: Equipment = {
      id: `eq-${crypto.randomUUID()}`,
      name: payload.name.trim(),
      status: payload.status,
      lastServiceDate: payload.lastServiceDate,
      description: payload.description,
    }

    equipmentDb = [newEquipment, ...equipmentDb]
    return HttpResponse.json(newEquipment, { status: 201 })
  }),

  http.put('*/api/equipment/:id', async ({ params, request }) => {
    const id = String(params.id)
    const updates = (await request.json()) as UpdateEquipmentDTO

    const index = equipmentDb.findIndex((item) => item.id === id)
    if (index < 0) {
      return HttpResponse.json({ message: 'Equipment not found.' }, { status: 404 })
    }

    equipmentDb[index] = {
      ...equipmentDb[index],
      ...updates,
      name: updates.name?.trim() || equipmentDb[index].name,
    }

    return HttpResponse.json(equipmentDb[index])
  }),

  http.delete('*/api/equipment/:id', ({ params }) => {
    const id = String(params.id)
    const index = equipmentDb.findIndex((item) => item.id === id)

    if (index < 0) {
      return HttpResponse.json({ message: 'Equipment not found.' }, { status: 404 })
    }

    const hasOpenRental = rentalsDb.some(
      (rental) => rental.equipmentId === id && ['pending', 'active'].includes(rental.status),
    )

    if (hasOpenRental) {
      return HttpResponse.json(
        { message: 'Cannot delete equipment with pending or active rentals.' },
        { status: 409 },
      )
    }

    equipmentDb.splice(index, 1)
    return new HttpResponse(null, { status: 204 })
  }),

  http.get('*/api/rentals', ({ request }) => {
    const url = new URL(request.url)
    const status = url.searchParams.get('status') as RentalStatus | null
    const requestedBy = url.searchParams.get('requestedBy')

    const filtered = rentalsDb.filter((rental) => {
      const matchesStatus = !status || rental.status === status
      const matchesForeman = !requestedBy || rental.requestedBy === requestedBy
      return matchesStatus && matchesForeman
    })

    return HttpResponse.json(filtered)
  }),

  http.get('*/api/rentals/:id', ({ params }) => {
    const id = String(params.id)
    const rental = rentalsDb.find((item) => item.id === id)

    if (!rental) {
      return HttpResponse.json({ message: 'Rental not found.' }, { status: 404 })
    }

    const detail: RentalDetail = {
      ...rental,
      timeline: rentalTimelineDb[id] ?? [{ label: 'Requested', at: rental.createdAt }],
    }

    return HttpResponse.json(detail)
  }),

  http.post('*/api/rentals', async ({ request }) => {
    const payload = (await request.json()) as CreateRentalRequestDTO
    const equipment = equipmentDb.find((item) => item.id === payload.equipmentId)
    const requester = users.find((user) => user.id === payload.requestedBy)

    if (!equipment) {
      return HttpResponse.json({ message: 'Equipment not found.' }, { status: 404 })
    }

    if (!requester || requester.role !== 'foreman') {
      return HttpResponse.json({ message: 'Only a foreman can request rentals.' }, { status: 403 })
    }

    if (equipment.status !== 'available') {
      return HttpResponse.json({ message: 'Equipment is not available for rental.' }, { status: 400 })
    }

    const createdAt = nowIso()
    const rental: Rental = {
      id: `rent-${crypto.randomUUID()}`,
      equipmentId: equipment.id,
      equipmentName: equipment.name,
      requestedBy: requester.id,
      requestedByName: requester.name,
      status: 'pending',
      startDate: payload.startDate,
      endDate: payload.endDate,
      notes: payload.notes,
      createdAt,
      updatedAt: createdAt,
    }

    rentalsDb = [rental, ...rentalsDb]
    rentalTimelineDb[rental.id] = [{ label: 'Requested', at: createdAt }]

    return HttpResponse.json(rental, { status: 201 })
  }),

  http.patch('*/api/rentals/:id/status', async ({ params, request }) => {
    const id = String(params.id)
    const payload = (await request.json()) as UpdateRentalStatusDTO
    const rentalIndex = rentalsDb.findIndex((item) => item.id === id)

    if (rentalIndex < 0) {
      return HttpResponse.json({ message: 'Rental not found.' }, { status: 404 })
    }

    const rental = rentalsDb[rentalIndex]
    const equipmentIndex = equipmentDb.findIndex((item) => item.id === rental.equipmentId)

    if (equipmentIndex < 0) {
      return HttpResponse.json({ message: 'Linked equipment not found.' }, { status: 404 })
    }

    if (payload.status === 'active') {
      if (rental.status !== 'pending') {
        return HttpResponse.json({ message: 'Only pending rentals can be approved.' }, { status: 400 })
      }

      if (equipmentDb[equipmentIndex].status !== 'available') {
        return HttpResponse.json(
          { message: 'Equipment is no longer available for approval.' },
          { status: 409 },
        )
      }

      equipmentDb[equipmentIndex] = {
        ...equipmentDb[equipmentIndex],
        status: 'in_use',
      }

      rentalsDb[rentalIndex] = {
        ...rental,
        status: 'active',
        updatedAt: nowIso(),
      }
      rentalTimelineDb[id] = [
        ...(rentalTimelineDb[id] ?? []),
        { label: 'Approved', at: rentalsDb[rentalIndex].updatedAt },
      ]

      return HttpResponse.json(rentalsDb[rentalIndex])
    }

    if (payload.status === 'rejected') {
      if (rental.status !== 'pending') {
        return HttpResponse.json({ message: 'Only pending rentals can be rejected.' }, { status: 400 })
      }

      rentalsDb[rentalIndex] = {
        ...rental,
        status: 'rejected',
        updatedAt: nowIso(),
      }
      rentalTimelineDb[id] = [
        ...(rentalTimelineDb[id] ?? []),
        { label: 'Rejected', at: rentalsDb[rentalIndex].updatedAt },
      ]

      return HttpResponse.json(rentalsDb[rentalIndex])
    }

    if (payload.status === 'returned') {
      if (rental.status !== 'active') {
        return HttpResponse.json({ message: 'Only active rentals can be returned.' }, { status: 400 })
      }

      equipmentDb[equipmentIndex] = {
        ...equipmentDb[equipmentIndex],
        status: 'available',
      }

      rentalsDb[rentalIndex] = {
        ...rental,
        status: 'returned',
        updatedAt: nowIso(),
      }
      rentalTimelineDb[id] = [
        ...(rentalTimelineDb[id] ?? []),
        { label: 'Returned', at: rentalsDb[rentalIndex].updatedAt },
      ]

      return HttpResponse.json(rentalsDb[rentalIndex])
    }

    return HttpResponse.json({ message: 'Unsupported status transition.' }, { status: 400 })
  }),
]
