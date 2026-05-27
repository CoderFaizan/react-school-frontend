import { useMemo } from 'react'
import { Wallet } from 'lucide-react'
import { feeStatusData } from '@/data/dashboard'
import { PremiumDonutChart } from '@/components/dashboard/PremiumDonutChart'

const segmentMeta = [
  { gradientId: 'feePaid', color: 'oklch(0.62 0.17 155)', glow: 'oklch(0.62 0.17 155 / 0.35)' },
  { gradientId: 'feePending', color: 'oklch(0.72 0.14 85)', glow: 'oklch(0.72 0.14 85 / 0.35)' },
  { gradientId: 'feeOverdue', color: 'oklch(0.58 0.2 25)', glow: 'oklch(0.58 0.2 25 / 0.35)' },
]

const segments = feeStatusData.map((d, i) => ({
  name: d.name,
  value: d.value,
  ...segmentMeta[i],
}))

export function FeeStatusChart() {
  const total = useMemo(() => feeStatusData.reduce((s, d) => s + d.value, 0), [])
  const paidPct = useMemo(
    () => ((segments[0].value / total) * 100).toFixed(1),
    [total],
  )

  return (
    <PremiumDonutChart
      title="Fee Collection Status"
      description="Paid vs outstanding fees"
      icon={Wallet}
      iconClassName="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
      accent="from-emerald-500 via-teal-500 to-rose-400"
      badge={`${paidPct}% collected`}
      badgeVariant="up"
      segments={segments}
      centerValue={`${paidPct}%`}
      centerLabel="Collected"
      centerSublabel={`${total.toLocaleString()} invoices`}
      summaryItems={[
        { label: 'Paid', value: segments[0].value.toLocaleString(), hint: `${paidPct}% collected` },
        { label: 'Pending', value: segments[1].value.toLocaleString(), hint: 'Awaiting payment' },
        { label: 'Overdue', value: segments[2].value.toLocaleString(), hint: 'Needs follow-up' },
      ]}
    />
  )
}
