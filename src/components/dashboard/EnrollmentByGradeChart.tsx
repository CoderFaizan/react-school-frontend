import { useMemo } from 'react'
import { Bar, BarChart, CartesianGrid, Cell, Tooltip, XAxis, YAxis } from 'recharts'
import { GraduationCap } from 'lucide-react'
import { enrollmentByGradeData } from '@/data/dashboard'
import {
  ChartCardHeader,
  ChartPlotArea,
  ChartShell,
  ChartSummary,
  PremiumTooltip,
  TrendBadge,
  chartAxisProps,
  chartGridProps,
  useChartIds,
} from '@/components/dashboard/chart-shared'

export function EnrollmentByGradeChart() {
  const id = useChartIds('enroll')
  const stats = useMemo(() => {
    const total = enrollmentByGradeData.reduce((s, d) => s + d.students, 0)
    const largest = enrollmentByGradeData.reduce((a, b) => (b.students > a.students ? b : a))
    return { total, largest }
  }, [])

  return (
    <ChartShell
      accent="from-violet-500 to-indigo-500"
      header={
        <ChartCardHeader
          icon={GraduationCap}
          iconClassName="bg-violet-500/15 text-violet-600 dark:text-violet-400"
          title="Enrollment by Grade"
          description="Student distribution across grades"
          badge={<TrendBadge label="7 grades" variant="neutral" />}
        />
      }
      footer={
        <ChartSummary
          items={[
            { label: 'Total', value: stats.total.toLocaleString(), hint: 'All grades' },
            { label: 'Largest', value: stats.largest.grade, hint: `${stats.largest.students} students` },
            { label: 'Avg / grade', value: Math.round(stats.total / 7).toLocaleString(), hint: 'Per class' },
          ]}
        />
      }
    >
      <ChartPlotArea height={320}>
        <BarChart data={enrollmentByGradeData} layout="vertical" margin={{ top: 4, right: 16, left: 4, bottom: 4 }} barCategoryGap="16%">
          <defs>
            <linearGradient id={id('bar')} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="oklch(0.55 0.2 264)" />
              <stop offset="100%" stopColor="oklch(0.65 0.16 200)" />
            </linearGradient>
          </defs>
          <CartesianGrid {...chartGridProps} horizontal={false} vertical />
          <XAxis type="number" {...chartAxisProps} />
          <YAxis
            type="category"
            dataKey="grade"
            width={76}
            tick={{ fontSize: 10, fill: 'var(--muted-foreground)', fontWeight: 500 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: 'oklch(0.55 0.2 264 / 0.06)' }}
            content={({ active, payload, label }) => (
              <PremiumTooltip
                active={active}
                label={String(label)}
                value={payload?.[0]?.value as number}
                sublabel="students enrolled"
                formatter={(v) => v.toLocaleString()}
                accentColor="oklch(0.55 0.2 264)"
              />
            )}
          />
          <Bar dataKey="students" radius={[0, 8, 8, 0]} animationDuration={1000}>
            {enrollmentByGradeData.map((_, i) => (
              <Cell key={i} fill={`url(#${id('bar')})`} opacity={0.75 + (i % 4) * 0.06} />
            ))}
          </Bar>
        </BarChart>
      </ChartPlotArea>
    </ChartShell>
  )
}
