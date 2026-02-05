import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { PackageSearch } from 'lucide-react'
import EmptyState from '../../../components/EmptyState'
import ErrorState from '../../../components/ErrorState'
import Loader from '../../../components/Loader'
import PageHeader from '../../../components/PageHeader'
import StatusBadge from '../../../components/StatusBadge'
import { Button } from '../../../components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../../components/ui/card'
import { Input } from '../../../components/ui/input'
import { Label } from '../../../components/ui/label'
import { Select } from '../../../components/ui/select'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../../../components/ui/tooltip'
import { formatDate } from '../../../lib/utils'
import { listEquipment } from '../../../services/equipmentService'
import type { EquipmentStatus } from '../../../types/equipment'

export default function ForemanEquipmentPage() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<EquipmentStatus | 'all'>('all')

  const equipmentQuery = useQuery({
    queryKey: ['equipment', 'foreman', { search, status }],
    queryFn: () => listEquipment({ search, status }),
  })

  if (equipmentQuery.isLoading) {
    return <Loader label="Loading equipment catalog..." />
  }

  if (equipmentQuery.isError) {
    return (
      <ErrorState
        error={equipmentQuery.error}
        onRetry={() => equipmentQuery.refetch()}
        title="Could not load equipment"
      />
    )
  }

  return (
    <TooltipProvider>
      <div className="space-y-6">
        <PageHeader
          subtitle="Browse equipment and submit rental requests"
          title="Equipment Catalog"
        />

        <div className="grid gap-4 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="equipmentSearch">Search</Label>
            <Input
              id="equipmentSearch"
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by equipment name"
              value={search}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="equipmentStatus">Status</Label>
            <Select
              id="equipmentStatus"
              onChange={(event) => setStatus(event.target.value as EquipmentStatus | 'all')}
              value={status}
            >
              <option value="all">All statuses</option>
              <option value="available">Available</option>
              <option value="in_use">In use</option>
              <option value="maintenance">Maintenance</option>
            </Select>
          </div>
        </div>

        {equipmentQuery.data?.length ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {equipmentQuery.data.map((item) => {
              const isAvailable = item.status === 'available'

              return (
                <Card key={item.id}>
                  <CardHeader>
                    <CardTitle className="text-base">{item.name}</CardTitle>
                    <CardDescription>
                      Last serviced {formatDate(item.lastServiceDate)}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <StatusBadge status={item.status} />
                  </CardContent>
                  <CardFooter className="justify-between gap-2">
                    <Button asChild size="sm" variant="outline">
                      <Link to={`/foreman/equipment/${item.id}`}>View</Link>
                    </Button>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <span>
                          <Button asChild disabled={!isAvailable} size="sm">
                            <Link to={`/foreman/equipment/${item.id}`}>Request rental</Link>
                          </Button>
                        </span>
                      </TooltipTrigger>
                      {!isAvailable ? (
                        <TooltipContent>
                          Only available equipment can be requested.
                        </TooltipContent>
                      ) : null}
                    </Tooltip>
                  </CardFooter>
                </Card>
              )
            })}
          </div>
        ) : (
          <EmptyState
            description="Try a different search term or status filter."
            icon={<PackageSearch className="h-5 w-5 text-slate-500" />}
            title="No equipment matches your filters"
          />
        )}
      </div>
    </TooltipProvider>
  )
}
