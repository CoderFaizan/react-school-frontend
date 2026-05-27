import { useMemo } from 'react'
import { Bar, BarChart, CartesianGrid, Cell, Tooltip, XAxis, YAxis } from 'recharts'
import { FileText } from 'lucide-react'
import { examPerformanceData } from '@/data/dashboard'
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

const palette = [
  'oklch(0.55 0.2 264)',
  'oklch(0.58 0.19 270)',
  'oklch(0.6 0.18 250)',
  'oklch(0.55 0.19 280)',
  'oklch(0.62 0.16 200)',
  'oklch(0.65 0.15 180)',
]

export function ExamPerformanceChart() {
  const id = useChartIds('exam')
  const stats = useMemo(() => {
    const avg = Math.round(examPerformanceData.reduce((s, d) => s + d.score, 0) / examPerformanceData.length)
    const best = examPerformanceData.reduce((a, b) => (b.score > a.score ? b : a))
    const avgPass = (examPerformanceData.reduce((s, d) => s + d.passRate, 0) / examPerformanceData.length).toFixed(1)
    return { avg, best, avgPass }
  }, [])

  return (
    <ChartShell
      accent="from-indigo-500 via-violet-500 to-purple-400"
      header={
        <ChartCardHeader
          icon={FileText}
          iconClassName="bg-indigo-500/15 text-indigo-600 dark:text-indigo-400"
          title="Exam Performance"
          description="Average scores by subject"
          badge={<TrendBadge label={`${stats.avg}% avg`} variant="up" />}
        />
      }
      footer={
        <ChartSummary
          items={[
            { label: 'Class average', value: `${stats.avg}%`, hint: 'All subjects' },
            { label: 'Top subject', value: stats.best.subject, hint: `${stats.best.score}% score` },
            { label: 'Pass rate', value: `${stats.avgPass}%`, hint: 'School-wide' },
          ]}
        />
      }
    >
      <ChartPlotArea height={300}>
        <BarChart data={examPerformanceData} margin={chartMargin} barCategoryGap="18%">
          <defs>
            {palette.map((color, i) => (
              <linearGradient key={i} id={id(`g-${i}`)} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.95} />
                <stop offset="100%" stopColor={color} stopOpacity={0.55} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid {...chartGridProps} />
          <XAxis dataKey="subject" {...chartAxisProps} dy={8} interval={0} tick={{ fontSize: 10 }} />
          <YAxis {...chartAxisProps} domain={[60, 100]} tickFormatter={(v) => `${v}%`} width={36} />
          <Tooltip
            cursor={{ fill: 'oklch(0.55 0.2 264 / 0.06)', radius: 6 }}
            content={({ active, payload, label }) => (
              <PremiumTooltip
                active={active}
                label={String(label)}
                value={payload?.[0]?.value as number}
                sublabel={`${payload?.[0]?.payload?.passRate}% pass rate`}
                formatter={(v) => `${v}% score`}
                accentColor="oklch(0.55 0.2 264)"
              />
            )}
          />
          <Bar dataKey="score" radius={[6, 6, 0, 0]} animationDuration={1000}>
            {examPerformanceData.map((_, i) => (
              <Cell key={i} fill={`url(#${id(`g-${i}`)})`} />
            ))}
          </Bar>
        </BarChart>
      </ChartPlotArea>
    </ChartShell>
  )
}
