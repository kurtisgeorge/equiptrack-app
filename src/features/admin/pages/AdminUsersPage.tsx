import { Users } from 'lucide-react'
import EmptyState from '../../../components/EmptyState'
import PageHeader from '../../../components/PageHeader'

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        subtitle="User directory and permissions management"
        title="Users"
      />
      <EmptyState
        description="User administration is planned for the next milestone."
        icon={<Users className="h-5 w-5 text-slate-500" />}
        title="User Management Coming Soon"
      />
    </div>
  )
}
