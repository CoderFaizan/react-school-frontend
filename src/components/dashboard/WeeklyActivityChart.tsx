import { useMemo } from 'react'
import { Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts'
import { Activity } from 'lucide-react'
import { weeklyActivityData } from '@/data/dashboard'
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

export function WeeklyActivityChart() {
  const id = useChartIds('activity')
  const stats = useMemo(() => {
    const total = weeklyActivityData.reduce((s, d) => s + d.activity, 0)
    const peak = weeklyActivityData.reduce((a, b) => (b.activity > a.activity ? b : a))
    const avg = Math.round(total / weeklyActivityData.length)
    return { total, peak, avg }
  }, [])

  return (
    <ChartShell
      accent="from-primary via-violet-500 to-indigo-400"
      className="lg:col-span-2"
      header={
        <ChartCardHeader
          icon={Activity}
          iconClassName="bg-primary/15 text-primary"
          title="Weekly Activity"
          description="Platform usage across the week"
          badge={<TrendBadge label="Fri peak" variant="neutral" />}
        />
      }
      footer={
        <ChartSummary
          items={[
            { label: 'Weekly total', value: stats.total.toLocaleString(), hint: 'All actions' },
            { label: 'Busiest day', value: stats.peak.day, hint: `${stats.peak.activity} events` },
            { label: 'Daily avg', value: stats.avg.toLocaleString(), hint: 'Per day' },
          ]}
        />
      }
    >
      <ChartPlotArea height={280}>
        <AreaChart data={weeklyActivityData} margin={chartMargin}>
          <defs>
            <linearGradient id={id('stroke')} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="oklch(0.52 0.2 264)" />
              <stop offset="50%" stopColor="oklch(0.58 0.18 240)" />
              <stop offset="100%" stopColor="oklch(0.62 0.16 200)" />
            </linearGradient>
            <linearGradient id={id('fill')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.55 0.2 264 / 0.4)" />
              <stop offset="100%" stopColor="oklch(0.55 0.2 264 / 0)" />
            </linearGradient>
          </defs>
          <CartesianGrid {...chartGridProps} />
          <XAxis dataKey="day" {...chartAxisProps} dy={8} />
          <YAxis {...chartAxisProps} width={32} />
          <Tooltip
            content={({ active, payload, label }) => (
              <PremiumTooltip
                active={active}
                label={String(label)}
                value={payload?.[0]?.value as number}
                sublabel="activity score"
                formatter={(v) => v.toLocaleString()}
                accentColor="oklch(0.55 0.2 264)"
              />
            )}
          />
          <Area
            type="monotone"
            dataKey="activity"
            stroke={`url(#${id('stroke')})`}
            strokeWidth={2.5}
            fill={`url(#${id('fill')})`}
            animationDuration={1000}
            dot={{ r: 3, stroke: 'var(--card)', strokeWidth: 2, fill: 'oklch(0.55 0.2 264)' }}
            activeDot={{ r: 7, stroke: 'var(--card)', strokeWidth: 3 }}
          />
        </AreaChart>
      </ChartPlotArea>
    </ChartShell>
  )
}
