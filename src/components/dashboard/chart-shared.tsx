import { useId, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/utils/cn'
import { springSmooth } from '@/utils/motion'
import type { LucideIcon } from 'lucide-react'
import { ResponsiveContainer } from 'recharts'

export const chartMargin = { top: 12, right: 12, left: 4, bottom: 4 }

export const chartAxisProps = {
  tick: { fontSize: 11, fill: 'var(--muted-foreground)', fontWeight: 500 },
  axisLine: false as const,
  tickLine: false as const,
}

export const chartGridProps = {
  strokeDasharray: '6 6',
  stroke: 'var(--border)',
  strokeOpacity: 0.45,
  vertical: false as const,
}

export function useChartIds(prefix: string) {
  const raw = useId().replace(/:/g, '')
  const base = `${prefix}-${raw}`
  return (name: string) => `${base}-${name}`
}

export function PremiumTooltip({
  active,
  label,
  value,
  sublabel,
  formatter,
  accentColor = 'var(--primary)',
}: {
  active?: boolean
  label?: string
  value?: string | number
  sublabel?: string
  formatter?: (v: number) => string
  accentColor?: string
}) {
  if (!active || value === undefined) return null
  const display =
    typeof value === 'number' && formatter ? formatter(value) : String(value)

  return (
    <div
      className="overflow-hidden rounded-xl border border-border/60 bg-popover/98 shadow-[var(--shadow-premium-lg)] backdrop-blur-xl"
      style={{ borderLeftWidth: 3, borderLeftColor: accentColor }}
    >
      <div className="px-4 py-3">
        {label && (
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            {label}
          </p>
        )}
        <p className="mt-1 text-xl font-bold tabular-nums tracking-tight">{display}</p>
        {sublabel && (
          <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: accentColor }}
            />
            {sublabel}
          </p>
        )}
      </div>
    </div>
  )
}

export function ChartCardHeader({
  icon: Icon,
  iconClassName,
  title,
  description,
  badge,
}: {
  icon: LucideIcon
  iconClassName: string
  title: string
  description: string
  badge?: ReactNode
}) {
  return (
    <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0 border-b border-border/40 bg-muted/20 pb-4">
      <div className="min-w-0">
        <CardTitle className="flex items-center gap-2.5 text-base">
          <span
            className={cn(
              'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ring-1 ring-black/5 dark:ring-white/10',
              iconClassName,
            )}
          >
            <Icon className="h-4 w-4" />
          </span>
          <span className="truncate">{title}</span>
        </CardTitle>
        <CardDescription className="mt-1 pl-[2.875rem]">{description}</CardDescription>
      </div>
      {badge}
    </CardHeader>
  )
}

export function TrendBadge({
  label,
  variant = 'up',
}: {
  label: string
  variant?: 'up' | 'down' | 'neutral'
}) {
  const styles = {
    up: 'border-emerald-500/25 bg-emerald-500/12 text-emerald-700 dark:text-emerald-400',
    down: 'border-rose-500/25 bg-rose-500/12 text-rose-700 dark:text-rose-400',
    neutral: 'border-primary/25 bg-primary/10 text-primary',
  }
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={springSmooth}
      className={cn(
        'flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold shadow-sm',
        styles[variant],
      )}
    >
      {label}
    </motion.div>
  )
}

export function ChartSummary({
  items,
  accent,
}: {
  items: { label: string; value: string; hint?: string }[]
  accent?: string
}) {
  return (
    <div className="grid grid-cols-2 gap-2 border-t border-border/40 bg-muted/15 p-3 sm:grid-cols-3 sm:gap-3 sm:p-4">
      {items.map((item, i) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springSmooth, delay: 0.15 + i * 0.05 }}
          className="group rounded-xl border border-border/40 bg-card/60 px-3 py-2.5 transition-colors hover:border-border/70 hover:bg-card"
        >
          <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {accent && i === 0 && (
              <span className={cn('h-1.5 w-1.5 rounded-full bg-gradient-to-r', accent)} />
            )}
            {item.label}
          </p>
          <p className="mt-1 text-sm font-bold tabular-nums tracking-tight">{item.value}</p>
          {item.hint && (
            <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">{item.hint}</p>
          )}
        </motion.div>
      ))}
    </div>
  )
}

export function ChartShell({
  accent,
  header,
  footer,
  children,
  className,
}: {
  accent: string
  header: ReactNode
  footer?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <Card className={cn('min-w-0 overflow-hidden', className)}>
      <div className={cn('h-1 w-full bg-gradient-to-r', accent)} />
      {header}
      <CardContent className="p-0">{children}</CardContent>
      {footer}
    </Card>
  )
}

export function MultiSeriesTooltip({
  active,
  payload,
  label,
  valueFormatter = (v: number) => v.toLocaleString(),
}: {
  active?: boolean
  payload?: { name: string; value: number; color: string }[]
  label?: string
  valueFormatter?: (v: number) => string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="overflow-hidden rounded-xl border border-border/60 bg-popover/98 shadow-[var(--shadow-premium-lg)] backdrop-blur-xl">
      {label && (
        <p className="border-b border-border/40 bg-muted/30 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
      )}
      <div className="space-y-2 px-4 py-3">
        {payload.map((p) => (
          <div key={p.name} className="flex items-center justify-between gap-6 text-sm">
            <span className="flex items-center gap-2 font-medium">
              <span
                className="h-2 w-2 rounded-full shadow-sm"
                style={{ background: p.color, boxShadow: `0 0 8px ${p.color}` }}
              />
              {p.name}
            </span>
            <span className="font-bold tabular-nums">{valueFormatter(p.value)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function ChartPlotArea({
  children,
  height = 280,
  className,
}: {
  children: ReactNode
  height?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ ...springSmooth, delay: 0.08 }}
      className={cn('relative mx-3 mb-3 mt-3 min-w-0 overflow-hidden rounded-2xl', className)}
      style={{ height }}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl border border-border/40 bg-gradient-to-b from-muted/40 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, var(--border) 1px, transparent 0)`,
          backgroundSize: '20px 20px',
        }}
        aria-hidden
      />
      <div className="relative h-full w-full min-w-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}

export function ChartSection({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <section className="min-w-0 space-y-4">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-bold tracking-tight">{title}</h2>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <div className="hidden h-px flex-1 bg-gradient-to-r from-border via-border/50 to-transparent sm:ml-6 sm:block" />
      </div>
      <div className="grid min-w-0 gap-4 lg:grid-cols-2">{children}</div>
    </section>
  )
}
