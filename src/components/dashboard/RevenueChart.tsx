import { useMemo } from 'react'
import { Bar, BarChart, CartesianGrid, Cell, Tooltip, XAxis, YAxis } from 'recharts'
import type { BarProps } from 'recharts'
import { DollarSign } from 'lucide-react'
import { revenueData } from '@/data/dashboard'
import {
  ChartCardHeader,
  ChartPlotArea,
  ChartShell,
  ChartSummary,
  PremiumTooltip,
  TrendBadge,
  chartAxisProps,
  chartGridProps,
  chartMargin,
  useChartIds,
} from '@/components/dashboard/chart-shared'

const barPalette = [
  { from: 'oklch(0.62 0.18 200)', to: 'oklch(0.52 0.2 220)' },
  { from: 'oklch(0.64 0.17 210)', to: 'oklch(0.54 0.19 230)' },
  { from: 'oklch(0.66 0.16 200)', to: 'oklch(0.56 0.18 220)' },
  { from: 'oklch(0.68 0.16 195)', to: 'oklch(0.58 0.17 215)' },
  { from: 'oklch(0.7 0.15 190)', to: 'oklch(0.6 0.17 210)' },
  { from: 'oklch(0.72 0.14 185)', to: 'oklch(0.62 0.16 205)' },
  { from: 'oklch(0.75 0.14 180)', to: 'oklch(0.65 0.16 200)' },
]

function PremiumBar(props: BarProps) {
  const x = Number(props.x ?? 0)
  const y = Number(props.y ?? 0)
  const width = Number(props.width ?? 0)
  const height = Number(props.height ?? 0)
  const fill = props.fill
  const r = 6
  const path = `
    M ${x},${y + r} Q ${x},${y} ${x + r},${y}
    L ${x + width - r},${y} Q ${x + width},${y} ${x + width},${y + r}
    L ${x + width},${y + height} L ${x},${y + height} Z
  `
  return <path d={path} fill={fill} style={{ filter: 'drop-shadow(0 3px 8px oklch(0.5 0.15 200 / 0.2))' }} />
}

export function RevenueChart() {
  const id = useChartIds('revenue')
  const stats = useMemo(() => {
    const total = revenueData.reduce((s, d) => s + d.revenue, 0)
    const best = revenueData.reduce((a, b) => (b.revenue > a.revenue ? b : a))
    const avg = Math.round(total / revenueData.length)
    return { total, best, avg }
  }, [])

  const formatMoney = (v: number) => (v >= 1000 ? `$${(v / 1000).toFixed(1)}k` : `$${v}`)

  return (
    <ChartShell
      accent="from-sky-500 via-cyan-500 to-teal-400"
      header={
        <ChartCardHeader
          icon={DollarSign}
          iconClassName="bg-sky-500/15 text-sky-600 dark:text-sky-400"
          title="Revenue Analytics"
          description="Monthly fee collections"
          badge={<TrendBadge label="+18.3%" variant="up" />}
        />
      }
      footer={
        <ChartSummary
          accent="from-sky-500 to-cyan-500"
          items={[
            { label: 'YTD Total', value: formatMoney(stats.total), hint: '7 months' },
            { label: 'Best month', value: stats.best.month, hint: formatMoney(stats.best.revenue) },
            { label: 'Average', value: formatMoney(stats.avg), hint: 'Per month' },
          ]}
        />
      }
    >
      <ChartPlotArea height={300}>
        <BarChart data={revenueData} margin={chartMargin} barCategoryGap="20%">
          <defs>
            {barPalette.map((g, i) => (
              <linearGradient key={i} id={id(`bar-${i}`)} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={g.from} />
                <stop offset="100%" stopColor={g.to} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid {...chartGridProps} />
          <XAxis dataKey="month" {...chartAxisProps} dy={8} />
          <YAxis {...chartAxisProps} tickFormatter={(v) => `$${v / 1000}k`} width={40} />
          <Tooltip
            cursor={{ fill: 'oklch(0.55 0.18 200 / 0.08)', radius: 8 }}
            content={({ active, payload, label }) => (
              <PremiumTooltip
                active={active}
                label={String(label)}
                value={payload?.[0]?.value as number}
                sublabel="fee collection"
                formatter={formatMoney}
                accentColor="oklch(0.62 0.18 200)"
              />
            )}
          />
          <Bar dataKey="revenue" shape={<PremiumBar />} animationDuration={1000} radius={[6, 6, 0, 0]}>
            {revenueData.map((_, i) => (
              <Cell key={i} fill={`url(#${id(`bar-${i}`)})`} />
            ))}
          </Bar>
        </BarChart>
      </ChartPlotArea>
    </ChartShell>
  )
}
