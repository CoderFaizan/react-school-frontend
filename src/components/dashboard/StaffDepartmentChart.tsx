import { useMemo } from 'react'
import { Users } from 'lucide-react'
import { staffByDepartmentData } from '@/data/dashboard'
import { PremiumDonutChart } from '@/components/dashboard/PremiumDonutChart'
import type { DonutSegment } from '@/components/dashboard/PremiumDonutChart'

const palette = [
  { color: 'oklch(0.55 0.2 264)', glow: 'oklch(0.55 0.2 264 / 0.35)' },
  { color: 'oklch(0.62 0.18 200)', glow: 'oklch(0.62 0.18 200 / 0.35)' },
  { color: 'oklch(0.65 0.16 280)', glow: 'oklch(0.65 0.16 280 / 0.35)' },
  { color: 'oklch(0.68 0.14 320)', glow: 'oklch(0.68 0.14 320 / 0.35)' },
  { color: 'oklch(0.6 0.17 155)', glow: 'oklch(0.6 0.17 155 / 0.35)' },
  { color: 'oklch(0.7 0.14 85)', glow: 'oklch(0.7 0.14 85 / 0.35)' },
]

export function StaffDepartmentChart() {
  const segments: DonutSegment[] = useMemo(
    () =>
      staffByDepartmentData.map((d, i) => ({
        name: d.name,
        value: d.value,
        gradientId: `staff${i}`,
        color: palette[i % palette.length].color,
        glow: palette[i % palette.length].glow,
      })),
    [],
  )

  const total = staffByDepartmentData.reduce((s, d) => s + d.value, 0)
  const largest = staffByDepartmentData.reduce((a, b) => (b.value > a.value ? b : a))

  return (
    <PremiumDonutChart
      title="Staff by Department"
      description="Teaching & admin distribution"
      icon={Users}
      iconClassName="bg-sky-500/15 text-sky-600 dark:text-sky-400"
      accent="from-sky-500 via-indigo-500 to-violet-400"
      badge={`${total} staff`}
      badgeVariant="neutral"
      segments={segments}
      centerValue={String(total)}
      centerLabel="Total staff"
      centerSublabel={`${largest.name} largest`}
      summaryItems={[
        { label: 'Total', value: String(total), hint: 'All departments' },
        { label: 'Largest dept', value: largest.name, hint: `${largest.value} members` },
        {
          label: 'Departments',
          value: String(staffByDepartmentData.length),
          hint: 'Active units',
        },
      ]}
    />
  )
}
