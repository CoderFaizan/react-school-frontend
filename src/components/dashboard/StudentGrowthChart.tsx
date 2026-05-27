import { useMemo } from 'react'
import { Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts'
import { GraduationCap } from 'lucide-react'
import { studentGrowthData } from '@/data/dashboard'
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

export function StudentGrowthChart() {
  const id = useChartIds('student')
  const stats = useMemo(() => {
    const first = studentGrowthData[0].students
    const last = studentGrowthData[studentGrowthData.length - 1].students
    const growth = (((last - first) / first) * 100).toFixed(1)
    const peak = Math.max(...studentGrowthData.map((d) => d.students))
    return { growth, total: last, peak }
  }, [])

  return (
    <ChartShell
      accent="from-violet-500 via-indigo-500 to-violet-400"
      className="lg:col-span-2 xl:col-span-1"
      header={
        <ChartCardHeader
          icon={GraduationCap}
          iconClassName="bg-violet-500/15 text-violet-600 dark:text-violet-400"
          title="Student Growth"
          description="Enrollment trend over the last 7 months"
          badge={<TrendBadge label={`+${stats.growth}%`} variant="up" />}
        />
      }
      footer={
        <ChartSummary
          accent="from-violet-500 to-indigo-500"
          items={[
            { label: 'Current', value: stats.total.toLocaleString(), hint: 'Total enrolled' },
            { label: 'Growth', value: `+${stats.growth}%`, hint: 'Since January' },
            { label: 'Peak month', value: 'Jul', hint: `${stats.peak.toLocaleString()} students` },
          ]}
        />
      }
    >
      <ChartPlotArea height={300}>
        <AreaChart data={studentGrowthData} margin={chartMargin}>
          <defs>
            <linearGradient id={id('stroke')} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="oklch(0.55 0.2 264)" />
              <stop offset="100%" stopColor="oklch(0.62 0.18 200)" />
            </linearGradient>
            <linearGradient id={id('fill')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.55 0.2 264 / 0.45)" />
              <stop offset="60%" stopColor="oklch(0.55 0.2 264 / 0.12)" />
              <stop offset="100%" stopColor="oklch(0.55 0.2 264 / 0)" />
            </linearGradient>
          </defs>
          <CartesianGrid {...chartGridProps} />
          <XAxis dataKey="month" {...chartAxisProps} dy={8} />
          <YAxis {...chartAxisProps} tickFormatter={(v) => `${(v / 1000).toFixed(1)}k`} width={36} />
          <Tooltip
            content={({ active, payload, label }) => (
              <PremiumTooltip
                active={active}
                label={String(label)}
                value={payload?.[0]?.value as number}
                sublabel="enrolled students"
                formatter={(v) => v.toLocaleString()}
                accentColor="oklch(0.55 0.2 264)"
              />
            )}
          />
          <Area
            type="monotone"
            dataKey="students"
            stroke={`url(#${id('stroke')})`}
            strokeWidth={2.5}
            fill={`url(#${id('fill')})`}
            animationDuration={1000}
            animationEasing="ease-out"
            activeDot={{
              r: 8,
              fill: 'oklch(0.55 0.2 264)',
              stroke: 'var(--card)',
              strokeWidth: 3,
            }}
            dot={{ r: 3, fill: 'oklch(0.55 0.2 264)', stroke: 'var(--card)', strokeWidth: 2 }}
          />
        </AreaChart>
      </ChartPlotArea>
    </ChartShell>
  )
}
