import { CalendarDays } from 'lucide-react'
import { statCards, recentStudents, feePayments, attendanceRecords } from '@/data/dashboard'
import { StatCard } from '@/components/dashboard/StatCard'
import { DashboardCharts } from '@/components/dashboard/DashboardCharts'
import { DataTable, StatusBadge } from '@/components/dashboard/DataTable'
import { RecentActivity } from '@/components/dashboard/RecentActivity'
import type { AttendanceRow, FeePaymentRow, StudentRow } from '@/types'

export function DashboardPage() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="min-w-0 space-y-8 overflow-x-hidden">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Live overview
          </div>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            Welcome back, <span className="text-gradient">Admin</span>
          </h1>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-border/60 bg-card/80 px-3 py-2 text-sm text-muted-foreground shadow-sm backdrop-blur-sm">
          <CalendarDays className="h-4 w-4 text-primary" />
          <span className="hidden sm:inline">{today}</span>
          <span className="sm:hidden">Today</span>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
        {statCards.map((card, i) => (
          <StatCard key={card.id} data={card} index={i} />
        ))}
      </div>

      <DashboardCharts />

      <div className="grid min-w-0 gap-6 xl:grid-cols-3">
        <div className="min-w-0 space-y-6 xl:col-span-2">
          <DataTable<StudentRow>
            title="Recent Students"
            data={recentStudents}
            searchKeys={['name', 'class', 'rollNo']}
            columns={[
              { key: 'name', label: 'Name', sortable: true },
              { key: 'class', label: 'Class', sortable: true },
              { key: 'rollNo', label: 'Roll No', sortable: true },
              {
                key: 'status',
                label: 'Status',
                sortable: true,
                render: (row) => <StatusBadge status={row.status} />,
              },
              { key: 'joined', label: 'Joined', sortable: true },
            ]}
          />

          <DataTable<FeePaymentRow>
            title="Fee Payments"
            data={feePayments}
            searchKeys={['student', 'method']}
            columns={[
              { key: 'student', label: 'Student', sortable: true },
              { key: 'amount', label: 'Amount', sortable: true },
              { key: 'method', label: 'Method', sortable: true },
              { key: 'date', label: 'Date', sortable: true },
              {
                key: 'status',
                label: 'Status',
                sortable: true,
                render: (row) => <StatusBadge status={row.status} />,
              },
            ]}
          />

          <DataTable<AttendanceRow>
            title="Attendance Records"
            data={attendanceRecords}
            searchKeys={['student', 'class']}
            columns={[
              { key: 'student', label: 'Student', sortable: true },
              { key: 'class', label: 'Class', sortable: true },
              { key: 'date', label: 'Date', sortable: true },
              {
                key: 'status',
                label: 'Status',
                sortable: true,
                render: (row) => <StatusBadge status={row.status} />,
              },
            ]}
          />
        </div>

        <div className="space-y-6">
          <RecentActivity />
        </div>
      </div>
    </div>
  )
}
