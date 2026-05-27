import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Cell, Pie, PieChart, ResponsiveContainer, Sector, Tooltip } from 'recharts'
import type { PieSectorDataItem } from 'recharts/types/polar/Pie'
import {
  ChartCardHeader,
  ChartShell,
  ChartSummary,
  PremiumTooltip,
  TrendBadge,
} from '@/components/dashboard/chart-shared'
import { springSmooth, springSnappy } from '@/utils/motion'
import type { LucideIcon } from 'lucide-react'

export interface DonutSegment {
  name: string
  value: number
  gradientId: string
  color: string
  glow: string
}

interface PremiumDonutChartProps {
  title: string
  description: string
  icon: LucideIcon
  iconClassName: string
  accent?: string
  badge?: string
  badgeVariant?: 'up' | 'down' | 'neutral'
  segments: DonutSegment[]
  centerLabel: string
  centerSublabel: string
  centerValue: string
  summaryText?: string
  summaryItems?: { label: string; value: string; hint?: string }[]
  valueFormatter?: (v: number) => string
}

function ActiveShape(props: PieSectorDataItem) {
  const { cx = 0, cy = 0, innerRadius = 0, outerRadius = 0, startAngle = 0, endAngle = 0, fill } = props
  return (
    <Sector
      cx={cx}
      cy={cy}
      innerRadius={innerRadius}
      outerRadius={(outerRadius as number) + 8}
      startAngle={startAngle}
      endAngle={endAngle}
      fill={fill}
      cornerRadius={10}
      style={{ filter: 'drop-shadow(0 6px 16px rgba(0,0,0,0.18))' }}
    />
  )
}

export function PremiumDonutChart({
  title,
  description,
  icon,
  iconClassName,
  accent = 'from-primary via-violet-500 to-indigo-400',
  badge,
  badgeVariant = 'neutral',
  segments,
  centerLabel,
  centerSublabel,
  centerValue,
  summaryText,
  summaryItems,
  valueFormatter = (v) => v.toLocaleString(),
}: PremiumDonutChartProps) {
  const total = useMemo(() => segments.reduce((s, d) => s + d.value, 0), [segments])
  const legendItems = useMemo(
    () => segments.map((seg) => ({ ...seg, pct: ((seg.value / total) * 100).toFixed(1) })),
    [segments, total],
  )

  return (
    <ChartShell
      accent={accent}
      header={
        <ChartCardHeader
          icon={icon}
          iconClassName={iconClassName}
          title={title}
          description={description}
          badge={badge ? <TrendBadge label={badge} variant={badgeVariant} /> : undefined}
        />
      }
      footer={
        summaryItems ? (
          <ChartSummary items={summaryItems} accent={accent} />
        ) : undefined
      }
    >
      <div className="flex flex-col items-center gap-6 px-3 py-4 sm:flex-row sm:items-stretch sm:px-4">
        <div className="relative mx-auto h-[220px] w-full max-w-[240px] shrink-0 sm:mx-0">
          <div className="pointer-events-none absolute inset-0 rounded-2xl border border-border/40 bg-gradient-to-b from-muted/40 to-transparent" />
          <div className="relative h-full w-full">
            <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <defs>
                {segments.map((s) => (
                  <linearGradient key={s.gradientId} id={s.gradientId} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={s.color} stopOpacity={1} />
                    <stop offset="100%" stopColor={s.color} stopOpacity={0.7} />
                  </linearGradient>
                ))}
              </defs>
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null
                  const item = payload[0]
                  const pct = ((Number(item.value) / total) * 100).toFixed(1)
                  const seg = segments.find((s) => s.name === item.name)
                  return (
                    <PremiumTooltip
                      active
                      label={String(item.name)}
                      value={Number(item.value)}
                      sublabel={`${pct}% of total`}
                      formatter={valueFormatter}
                      accentColor={seg?.color}
                    />
                  )
                }}
              />
              <Pie
                data={[...segments]}
                cx="50%"
                cy="50%"
                innerRadius={68}
                outerRadius={96}
                paddingAngle={5}
                cornerRadius={10}
                dataKey="value"
                stroke="var(--card)"
                strokeWidth={4}
                activeShape={ActiveShape}
                animationDuration={1000}
                animationEasing="ease-out"
              >
                {segments.map((entry) => (
                  <Cell key={entry.name} fill={`url(#${entry.gradientId})`} />
                ))}
              </Pie>
            </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ ...springSmooth, delay: 0.15 }}
              className="text-3xl font-bold tracking-tight tabular-nums text-gradient"
            >
              {centerValue}
            </motion.span>
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              {centerLabel}
            </span>
            <span className="mt-0.5 text-[11px] text-muted-foreground">{centerSublabel}</span>
          </div>
        </div>

        <div className="w-full min-w-0 flex-1 space-y-3 sm:py-1">
          {legendItems.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...springSmooth, delay: 0.1 + i * 0.06 }}
              className="space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2 text-sm">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full ring-2 ring-card"
                    style={{ background: item.color, boxShadow: `0 0 10px ${item.glow}` }}
                  />
                  <span className="font-medium">{item.name}</span>
                </div>
                <span className="tabular-nums text-muted-foreground">
                  {valueFormatter(item.value)} · {item.pct}%
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted/50">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: item.color, boxShadow: `0 0 10px ${item.glow}` }}
                  initial={{ width: 0 }}
                  animate={{ width: `${item.pct}%` }}
                  transition={{ ...springSnappy, delay: 0.2 + i * 0.08 }}
                />
              </div>
            </motion.div>
          ))}
          {summaryText && !summaryItems && (
            <div className="rounded-xl border border-border/50 bg-muted/30 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
              {summaryText}
            </div>
          )}
        </div>
      </div>
    </ChartShell>
  )
}
