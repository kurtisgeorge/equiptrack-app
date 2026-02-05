import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import ErrorState from '../../../components/ErrorState'
import Loader from '../../../components/Loader'
import PageHeader from '../../../components/PageHeader'
import StatusBadge from '../../../components/StatusBadge'
import { Button } from '../../../components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card'
import { getSession } from '../../../lib/auth'
import { formatDate } from '../../../lib/utils'
import { getEquipment } from '../../../services/equipmentService'
import { createRentalRequest } from '../../../services/rentalService'
import RentalRequestForm from '../../rentals/components/RentalRequestForm'

export default function ForemanEquipmentDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const session = getSession()

  const equipmentQuery = useQuery({
    enabled: Boolean(id),
    queryKey: ['equipment', id],
    queryFn: () => getEquipment(id as string),
  })

  const requestMutation = useMutation({
    mutationFn: (values: { startDate: string; endDate?: string; notes?: string }) =>
      createRentalRequest({
        equipmentId: id as string,
        requestedBy: session?.user.id ?? '',
        startDate: values.startDate,
        endDate: values.endDate || undefined,
        notes: values.notes || undefined,
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['rentals'] })
      await queryClient.invalidateQueries({ queryKey: ['equipment'] })
      await queryClient.invalidateQueries({ queryKey: ['foreman-summary'] })
      toast.success('Rental request submitted for approval.')
      navigate('/foreman/rentals', { replace: true })
    },
    onError: () => {
      toast.error('Could not submit rental request.')
    },
  })

  if (equipmentQuery.isLoading) {
    return <Loader label="Loading equipment detail..." />
  }

  if (equipmentQuery.isError || !equipmentQuery.data) {
    return (
      <ErrorState
        error={equipmentQuery.error ?? new Error('Equipment not found.')}
        onRetry={() => equipmentQuery.refetch()}
        title="Could not load equipment"
      />
    )
  }

  const isAvailable = equipmentQuery.data.status === 'available'

  return (
    <div className="space-y-6">
      <PageHeader
        actions={
          <Button asChild variant="outline">
            <Link to="/foreman/equipment">Back to equipment</Link>
          </Button>
        }
        subtitle="View asset details and create rental request"
        title={equipmentQuery.data.name}
      />

      <Card>
        <CardHeader>
          <CardTitle>Equipment information</CardTitle>
          <CardDescription>Operational metadata</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 text-sm md:grid-cols-2">
          <p><span className="font-medium">Status:</span> <StatusBadge status={equipmentQuery.data.status} /></p>
          <p><span className="font-medium">Last Service:</span> {formatDate(equipmentQuery.data.lastServiceDate)}</p>
          {equipmentQuery.data.model ? <p><span className="font-medium">Model:</span> {equipmentQuery.data.model}</p> : null}
          {equipmentQuery.data.description ? (
            <p className="md:col-span-2"><span className="font-medium">Description:</span> {equipmentQuery.data.description}</p>
          ) : null}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Request rental</CardTitle>
          <CardDescription>
            {isAvailable
              ? 'Submit start/end dates for admin approval.'
              : 'This equipment is not available. Requesting is disabled until status changes.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isAvailable ? (
            <RentalRequestForm
              isSubmitting={requestMutation.isPending}
              onSubmit={(values) => requestMutation.mutate(values)}
            />
          ) : (
            <div className="rounded-md border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
              This equipment cannot be requested while marked {equipmentQuery.data.status.replace('_', ' ')}.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
