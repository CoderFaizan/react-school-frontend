import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, TrendingUp } from 'lucide-react'
import type { StatCardData } from '@/types'
import { cn } from '@/utils/cn'
import { sidebarTransition } from '@/utils/motion'

interface StatCardProps {
  data: StatCardData
  index: number
}

const cardThemes: Record<
  string,
  {
    accent: string
    iconBg: string
    iconColor: string
    spark: string
    sparkFill: string
    hoverBorder: string
  }
> = {
  students: {
    accent: 'from-violet-500 to-indigo-500',
    iconBg: 'bg-gradient-to-br from-violet-500/20 to-indigo-500/10',
    iconColor: 'text-violet-600 dark:text-violet-400',
    spark: 'oklch(0.55 0.2 264)',
    sparkFill: 'oklch(0.55 0.2 264 / 0.15)',
    hoverBorder: 'group-hover:border-violet-500/30',
  },
  teachers: {
    accent: 'from-sky-500 to-cyan-500',
    iconBg: 'bg-gradient-to-br from-sky-500/20 to-cyan-500/10',
    iconColor: 'text-sky-600 dark:text-sky-400',
    spark: 'oklch(0.62 0.18 200)',
    sparkFill: 'oklch(0.62 0.18 200 / 0.15)',
    hoverBorder: 'group-hover:border-sky-500/30',
  },
  revenue: {
    accent: 'from-emerald-500 to-teal-500',
    iconBg: 'bg-gradient-to-br from-emerald-500/20 to-teal-500/10',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    spark: 'oklch(0.62 0.17 155)',
    sparkFill: 'oklch(0.62 0.17 155 / 0.15)',
    hoverBorder: 'group-hover:border-emerald-500/30',
  },
  attendance: {
    accent: 'from-amber-500 to-orange-500',
    iconBg: 'bg-gradient-to-br from-amber-500/20 to-orange-500/10',
    iconColor: 'text-amber-600 dark:text-amber-400',
    spark: 'oklch(0.72 0.14 85)',
    sparkFill: 'oklch(0.72 0.14 85 / 0.15)',
    hoverBorder: 'group-hover:border-amber-500/30',
  },
  'pending-fees': {
    accent: 'from-rose-500 to-pink-500',
    iconBg: 'bg-gradient-to-br from-rose-500/20 to-pink-500/10',
    iconColor: 'text-rose-600 dark:text-rose-400',
    spark: 'oklch(0.58 0.2 25)',
    sparkFill: 'oklch(0.58 0.2 25 / 0.15)',
    hoverBorder: 'group-hover:border-rose-500/30',
  },
  admissions: {
    accent: 'from-fuchsia-500 to-purple-500',
    iconBg: 'bg-gradient-to-br from-fuchsia-500/20 to-purple-500/10',
    iconColor: 'text-fuchsia-600 dark:text-fuchsia-400',
    spark: 'oklch(0.6 0.2 320)',
    sparkFill: 'oklch(0.6 0.2 320 / 0.15)',
    hoverBorder: 'group-hover:border-fuchsia-500/30',
  },
}

function MiniSparkline({
  values,
  stroke,
  fill,
}: {
  values: number[]
  stroke: string
  fill: string
}) {
  if (values.length < 2) return null

  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min || 1

  const linePoints = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * 100
      const y = 28 - ((v - min) / range) * 24
      return `${x},${y}`
    })
    .join(' ')

  const areaPoints = `0,32 ${linePoints} 100,32`

  return (
    <svg
      viewBox="0 0 100 32"
      className="h-10 w-full"
      preserveAspectRatio="none"
      aria-hidden
    >
      <polygon points={areaPoints} fill={fill} />
      <polyline
        points={linePoints}
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export function StatCard({ data, index }: StatCardProps) {
  const Icon = data.icon
  const isUp = data.trend === 'up'
  const theme = cardThemes[data.id] ?? cardThemes.students

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, ...sidebarTransition }}
      whileHover={{ y: -4, transition: sidebarTransition }}
      className="group h-full"
    >
      <div
        className={cn(
          'premium-card relative flex h-full flex-col overflow-hidden border-border/50 p-0 transition-colors',
          theme.hoverBorder,
        )}
      >
        {/* Top accent bar */}
        <div className={cn('h-1 w-full bg-gradient-to-r', theme.accent)} />

        <div className="relative flex flex-1 flex-col p-5">
          {/* Ambient glow */}
          <div
            className={cn(
              'pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br opacity-30 blur-3xl transition-opacity group-hover:opacity-50',
              data.gradient,
            )}
          />

          <div className="relative flex items-start justify-between gap-3">
            <div
              className={cn(
                'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ring-1 ring-black/5 dark:ring-white/10',
                theme.iconBg,
              )}
            >
              <Icon className={cn('h-5 w-5', theme.iconColor)} />
            </div>
            <div
              className={cn(
                'flex flex-col items-end gap-0.5 rounded-xl px-2.5 py-1.5',
                isUp
                  ? 'bg-emerald-500/10 ring-1 ring-emerald-500/15'
                  : 'bg-rose-500/10 ring-1 ring-rose-500/15',
              )}
            >
              <div className="flex items-center gap-0.5">
                {isUp ? (
                  <ArrowUpRight
                    className={cn(
                      'h-3.5 w-3.5',
                      isUp ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600',
                    )}
                  />
                ) : (
                  <ArrowDownRight className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" />
                )}
                <span
                  className={cn(
                    'text-sm font-bold tabular-nums',
                    isUp
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-rose-700 dark:text-rose-400',
                  )}
                >
                  {data.change}%
                </span>
              </div>
              {data.period && (
                <span className="text-[10px] text-muted-foreground">{data.period}</span>
              )}
            </div>
          </div>

          <div className="relative mt-4 flex-1">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {data.title}
            </p>
            <p className="mt-1.5 text-3xl font-bold tracking-tight tabular-nums">{data.value}</p>
          </div>

          {data.sparkline && data.sparkline.length > 1 && (
            <div className="relative mt-4 border-t border-border/40 pt-3">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1 text-[10px] font-medium text-muted-foreground">
                  <TrendingUp className="h-3 w-3" />
                  Trend
                </span>
                <span className="text-[10px] text-muted-foreground">Last 7 periods</span>
              </div>
              <MiniSparkline
                values={data.sparkline}
                stroke={theme.spark}
                fill={theme.sparkFill}
              />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
