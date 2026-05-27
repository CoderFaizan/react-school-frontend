import { useMemo } from 'react'
import { Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts'
import { ClipboardCheck } from 'lucide-react'
import { attendanceTrendData } from '@/data/dashboard'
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

export function AttendanceTrendChart() {
  const id = useChartIds('att-trend')
  const stats = useMemo(() => {
    const first = attendanceTrendData[0].rate
    const last = attendanceTrendData[attendanceTrendData.length - 1].rate
    const change = (last - first).toFixed(1)
    const min = Math.min(...attendanceTrendData.map((d) => d.rate))
    return { last, change, min }
  }, [])

  return (
    <ChartShell
      accent="from-amber-500 via-orange-400 to-amber-400"
      header={
        <ChartCardHeader
          icon={ClipboardCheck}
          iconClassName="bg-amber-500/15 text-amber-600 dark:text-amber-400"
          title="Attendance Trend"
          description="Monthly attendance rate"
          badge={<TrendBadge label={`+${stats.change}%`} variant="up" />}
        />
      }
      footer={
        <ChartSummary
          items={[
            { label: 'Current', value: `${stats.last}%`, hint: 'This month' },
            { label: 'Improvement', value: `+${stats.change}%`, hint: 'Since January' },
            { label: 'Lowest', value: `${stats.min}%`, hint: 'YTD minimum' },
          ]}
        />
      }
    >
      <ChartPlotArea height={300}>
        <AreaChart data={attendanceTrendData} margin={chartMargin}>
          <defs>
            <linearGradient id={id('stroke')} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="oklch(0.72 0.14 85)" />
              <stop offset="100%" stopColor="oklch(0.62 0.17 155)" />
            </linearGradient>
            <linearGradient id={id('fill')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.72 0.14 85 / 0.4)" />
              <stop offset="100%" stopColor="oklch(0.72 0.14 85 / 0)" />
            </linearGradient>
          </defs>
          <CartesianGrid {...chartGridProps} />
          <XAxis dataKey="month" {...chartAxisProps} dy={8} />
          <YAxis {...chartAxisProps} domain={[88, 96]} tickFormatter={(v) => `${v}%`} width={36} />
          <Tooltip
            content={({ active, payload, label }) => (
              <PremiumTooltip
                active={active}
                label={String(label)}
                value={payload?.[0]?.value as number}
                sublabel="attendance rate"
                formatter={(v) => `${v}%`}
                accentColor="oklch(0.72 0.14 85)"
              />
            )}
          />
          <Area
            type="monotone"
            dataKey="rate"
            stroke={`url(#${id('stroke')})`}
            strokeWidth={2.5}
            fill={`url(#${id('fill')})`}
            animationDuration={1000}
            dot={{ r: 3, fill: 'oklch(0.72 0.14 85)', stroke: 'var(--card)', strokeWidth: 2 }}
            activeDot={{ r: 7, stroke: 'var(--card)', strokeWidth: 3 }}
          />
        </AreaChart>
      </ChartPlotArea>
    </ChartShell>
  )
}
