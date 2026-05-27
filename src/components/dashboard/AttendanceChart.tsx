import { useMemo } from 'react'
import { ClipboardCheck } from 'lucide-react'
import { PremiumDonutChart } from '@/components/dashboard/PremiumDonutChart'

const segments = [
  {
    name: 'Present',
    value: 2680,
    gradientId: 'attendancePresent',
    color: 'oklch(0.62 0.17 155)',
    glow: 'oklch(0.62 0.17 155 / 0.35)',
  },
  {
    name: 'Late',
    value: 69,
    gradientId: 'attendanceLate',
    color: 'oklch(0.72 0.14 85)',
    glow: 'oklch(0.72 0.14 85 / 0.35)',
  },
  {
    name: 'Absent',
    value: 98,
    gradientId: 'attendanceAbsent',
    color: 'oklch(0.58 0.2 25)',
    glow: 'oklch(0.58 0.2 25 / 0.35)',
  },
]

export function AttendanceChart() {
  const total = useMemo(() => segments.reduce((s, d) => s + d.value, 0), [])
  const presentRate = useMemo(() => ((segments[0].value / total) * 100).toFixed(1), [total])

  return (
    <PremiumDonutChart
      title="Attendance Today"
      description="Present vs absent breakdown"
      icon={ClipboardCheck}
      iconClassName="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
      accent="from-emerald-500 via-teal-500 to-amber-400"
      badge="+2.1%"
      badgeVariant="up"
      segments={segments}
      centerValue={`${presentRate}%`}
      centerLabel="Present"
      centerSublabel={`${total.toLocaleString()} students`}
      summaryItems={[
        { label: 'Present', value: segments[0].value.toLocaleString(), hint: `${presentRate}% of total` },
        { label: 'Late', value: segments[1].value.toLocaleString(), hint: 'Arrived after bell' },
        { label: 'Absent', value: segments[2].value.toLocaleString(), hint: 'Requires follow-up' },
      ]}
    />
  )
}
