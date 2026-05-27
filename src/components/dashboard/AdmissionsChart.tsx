import { useMemo } from 'react'
import { Bar, BarChart, CartesianGrid, Legend, Tooltip, XAxis, YAxis } from 'recharts'
import { UserPlus } from 'lucide-react'
import { admissionsData } from '@/data/dashboard'
import {
  ChartCardHeader,
  ChartPlotArea,
  ChartShell,
  ChartSummary,
  MultiSeriesTooltip,
  TrendBadge,
  chartAxisProps,
  chartGridProps,
  chartMargin,
  useChartIds,
} from '@/components/dashboard/chart-shared'

export function AdmissionsChart() {
  const id = useChartIds('admissions')
  const stats = useMemo(() => {
    const apps = admissionsData.reduce((s, d) => s + d.applications, 0)
    const enrolled = admissionsData.reduce((s, d) => s + d.enrolled, 0)
    const rate = ((enrolled / apps) * 100).toFixed(1)
    return { apps, enrolled, rate }
  }, [])

  return (
    <ChartShell
      accent="from-fuchsia-500 via-purple-500 to-emerald-400"
      header={
        <ChartCardHeader
          icon={UserPlus}
          iconClassName="bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-400"
          title="Admissions Pipeline"
          description="Applications vs enrollments"
          badge={<TrendBadge label={`${stats.rate}% conversion`} variant="up" />}
        />
      }
      footer={
        <ChartSummary
          items={[
            { label: 'Applications', value: stats.apps.toLocaleString(), hint: 'YTD total' },
            { label: 'Enrolled', value: stats.enrolled.toLocaleString(), hint: 'Confirmed' },
            { label: 'Conversion', value: `${stats.rate}%`, hint: 'Success rate' },
          ]}
        />
      }
    >
      <ChartPlotArea height={280}>
        <BarChart data={admissionsData} margin={chartMargin} barCategoryGap="22%" barGap={4}>
          <defs>
            <linearGradient id={id('app')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.65 0.18 320)" />
              <stop offset="100%" stopColor="oklch(0.55 0.2 300)" stopOpacity={0.7} />
            </linearGradient>
            <linearGradient id={id('enroll')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.62 0.17 155)" />
              <stop offset="100%" stopColor="oklch(0.52 0.18 160)" stopOpacity={0.7} />
            </linearGradient>
          </defs>
          <CartesianGrid {...chartGridProps} />
          <XAxis dataKey="month" {...chartAxisProps} dy={8} />
          <YAxis {...chartAxisProps} width={32} />
          <Tooltip
            cursor={{ fill: 'oklch(0.55 0.2 264 / 0.06)', radius: 6 }}
            content={({ active, payload, label }) => (
              <MultiSeriesTooltip
                active={active}
                label={String(label)}
                payload={payload?.map((p) => ({
                  name: String(p.name),
                  value: p.value as number,
                  color: p.name === 'Applications' ? 'oklch(0.6 0.18 320)' : 'oklch(0.62 0.17 155)',
                }))}
              />
            )}
          />
          <Legend
            wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
            iconType="circle"
            formatter={(value) => <span className="text-muted-foreground">{value}</span>}
          />
          <Bar
            dataKey="applications"
            name="Applications"
            fill={`url(#${id('app')})`}
            radius={[6, 6, 0, 0]}
            animationDuration={1000}
          />
          <Bar
            dataKey="enrolled"
            name="Enrolled"
            fill={`url(#${id('enroll')})`}
            radius={[6, 6, 0, 0]}
            animationDuration={1000}
            animationBegin={120}
          />
        </BarChart>
      </ChartPlotArea>
    </ChartShell>
  )
}
