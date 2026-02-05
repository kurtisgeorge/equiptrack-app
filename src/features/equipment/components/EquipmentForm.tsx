import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Label } from '../../../components/ui/label'
import { Select } from '../../../components/ui/select'
import { Textarea } from '../../../components/ui/textarea'
import type { CreateEquipmentDTO, Equipment, EquipmentStatus } from '../../../types/equipment'

const schema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters.'),
  status: z.enum(['available', 'in_use', 'maintenance']),
  lastServiceDate: z.string().min(1, 'Last service date is required.'),
  description: z.string().max(300, 'Description must be under 300 characters.').optional(),
})

type EquipmentFormValues = z.infer<typeof schema>

type EquipmentFormProps = {
  initialValues?: Partial<Equipment>
  isSubmitting?: boolean
  submitLabel: string
  onSubmit: (values: CreateEquipmentDTO) => void
  onCancel?: () => void
}

const statusOptions: Array<{ label: string; value: EquipmentStatus }> = [
  { label: 'Available', value: 'available' },
  { label: 'In Use', value: 'in_use' },
  { label: 'Maintenance', value: 'maintenance' },
]

export default function EquipmentForm({
  initialValues,
  isSubmitting,
  submitLabel,
  onSubmit,
  onCancel,
}: EquipmentFormProps) {
  const form = useForm<EquipmentFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: initialValues?.name ?? '',
      status: initialValues?.status ?? 'available',
      lastServiceDate: initialValues?.lastServiceDate ?? '',
      description: initialValues?.description ?? '',
    },
  })

  return (
    <form className="space-y-4" onSubmit={form.handleSubmit((values) => onSubmit(values))}>
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" {...form.register('name')} />
        {form.formState.errors.name ? (
          <p className="text-xs text-red-600">{form.formState.errors.name.message}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="status">Status</Label>
        <Select id="status" {...form.register('status')}>
          {statusOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="lastServiceDate">Last Service Date</Label>
        <Input id="lastServiceDate" type="date" {...form.register('lastServiceDate')} />
        {form.formState.errors.lastServiceDate ? (
          <p className="text-xs text-red-600">{form.formState.errors.lastServiceDate.message}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" placeholder="Optional details" {...form.register('description')} />
        {form.formState.errors.description ? (
          <p className="text-xs text-red-600">{form.formState.errors.description.message}</p>
        ) : null}
      </div>

      <div className="flex items-center justify-end gap-2">
        {onCancel ? (
          <Button onClick={onCancel} type="button" variant="outline">
            Cancel
          </Button>
        ) : null}
        <Button disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Saving...' : submitLabel}
        </Button>
      </div>
    </form>
  )
}
