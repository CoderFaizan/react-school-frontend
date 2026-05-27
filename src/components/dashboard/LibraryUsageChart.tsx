import { useMemo } from 'react'
import { Area, AreaChart, CartesianGrid, Legend, Tooltip, XAxis, YAxis } from 'recharts'
import { BookOpen } from 'lucide-react'
import { libraryUsageData } from '@/data/dashboard'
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

export function LibraryUsageChart() {
  const id = useChartIds('library')
  const stats = useMemo(() => {
    const last = libraryUsageData[libraryUsageData.length - 1]
    const booksGrowth = (
      ((last.books - libraryUsageData[0].books) / libraryUsageData[0].books) *
      100
    ).toFixed(0)
    const totalDigital = libraryUsageData.reduce((s, d) => s + d.digital, 0)
    return { last, booksGrowth, totalDigital }
  }, [])

  return (
    <ChartShell
      accent="from-teal-500 via-cyan-500 to-emerald-400"
      className="lg:col-span-2"
      header={
        <ChartCardHeader
          icon={BookOpen}
          iconClassName="bg-teal-500/15 text-teal-600 dark:text-teal-400"
          title="Library Usage"
          description="Physical books vs digital resources"
          badge={<TrendBadge label={`+${stats.booksGrowth}% books`} variant="up" />}
        />
      }
      footer={
        <ChartSummary
          items={[
            {
              label: 'Physical (Jul)',
              value: stats.last.books.toLocaleString(),
              hint: 'Monthly checkouts',
            },
            {
              label: 'Digital (Jul)',
              value: stats.last.digital.toLocaleString(),
              hint: 'E-resources',
            },
            {
              label: 'Digital YTD',
              value: stats.totalDigital.toLocaleString(),
              hint: 'Total accesses',
            },
          ]}
        />
      }
    >
      <ChartPlotArea height={300}>
        <AreaChart data={libraryUsageData} margin={chartMargin}>
          <defs>
            <linearGradient id={id('books-fill')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.55 0.18 200 / 0.45)" />
              <stop offset="100%" stopColor="oklch(0.55 0.18 200 / 0)" />
            </linearGradient>
            <linearGradient id={id('digital-fill')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.62 0.17 155 / 0.45)" />
              <stop offset="100%" stopColor="oklch(0.62 0.17 155 / 0)" />
            </linearGradient>
            <linearGradient id={id('books-stroke')} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="oklch(0.55 0.18 200)" />
              <stop offset="100%" stopColor="oklch(0.62 0.18 200)" />
            </linearGradient>
            <linearGradient id={id('digital-stroke')} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="oklch(0.58 0.17 155)" />
              <stop offset="100%" stopColor="oklch(0.68 0.15 180)" />
            </linearGradient>
          </defs>
          <CartesianGrid {...chartGridProps} />
          <XAxis dataKey="month" {...chartAxisProps} dy={8} />
          <YAxis {...chartAxisProps} tickFormatter={(v) => `${(v / 1000).toFixed(1)}k`} width={40} />
          <Tooltip
            content={({ active, payload, label }) => (
              <MultiSeriesTooltip
                active={active}
                label={String(label)}
                payload={payload?.map((p) => ({
                  name: String(p.name),
                  value: p.value as number,
                  color: p.dataKey === 'books' ? 'oklch(0.55 0.18 200)' : 'oklch(0.62 0.17 155)',
                }))}
              />
            )}
          />
          <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} iconType="circle" />
          <Area
            type="monotone"
            dataKey="books"
            name="Physical Books"
            stroke={`url(#${id('books-stroke')})`}
            fill={`url(#${id('books-fill')})`}
            strokeWidth={2.5}
            animationDuration={1000}
            dot={{ r: 2, stroke: 'var(--card)', strokeWidth: 2, fill: 'oklch(0.55 0.18 200)' }}
            activeDot={{ r: 6, stroke: 'var(--card)', strokeWidth: 2 }}
          />
          <Area
            type="monotone"
            dataKey="digital"
            name="Digital"
            stroke={`url(#${id('digital-stroke')})`}
            fill={`url(#${id('digital-fill')})`}
            strokeWidth={2.5}
            animationDuration={1000}
            animationBegin={100}
            dot={{ r: 2, stroke: 'var(--card)', strokeWidth: 2, fill: 'oklch(0.62 0.17 155)' }}
            activeDot={{ r: 6, stroke: 'var(--card)', strokeWidth: 2 }}
          />
        </AreaChart>
      </ChartPlotArea>
    </ChartShell>
  )
}
