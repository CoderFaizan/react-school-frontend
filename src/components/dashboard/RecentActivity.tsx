import { motion } from 'framer-motion'
import {
  ClipboardCheck,
  DollarSign,
  GraduationCap,
  Users,
} from 'lucide-react'
import { recentActivity } from '@/data/dashboard'
import type { ActivityItem } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/utils/cn'

const iconMap = {
  admission: GraduationCap,
  payment: DollarSign,
  attendance: ClipboardCheck,
  teacher: Users,
}

const colorMap = {
  admission: 'bg-violet-500/15 text-violet-600 dark:text-violet-400',
  payment: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
  attendance: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
  teacher: 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
}

function ActivityRow({ item, index }: { item: ActivityItem; index: number }) {
  const Icon = iconMap[item.type]
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.06 }}
      className="relative flex gap-3 pb-6 last:pb-0"
    >
      <div className="absolute left-[19px] top-10 h-[calc(100%-16px)] w-px bg-gradient-to-b from-border via-border/50 to-transparent last:hidden" />
      <div
        className={cn(
          'relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-black/5 dark:ring-white/10',
          colorMap[item.type],
        )}
      >
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1 pt-0.5">
        <p className="text-sm font-medium">{item.title}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">{item.description}</p>
        <p className="mt-1 text-[11px] text-muted-foreground">{item.time}</p>
      </div>
    </motion.div>
  )
}

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        {recentActivity.map((item, i) => (
          <ActivityRow key={item.id} item={item} index={i} />
        ))}
      </CardContent>
    </Card>
  )
}
