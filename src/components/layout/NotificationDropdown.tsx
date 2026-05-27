import { AlertCircle, Bell, CheckCheck, FileText, Sparkles } from 'lucide-react'
import { notifications } from '@/data/dashboard'
import type { NotificationItem } from '@/types'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/utils/cn'

function getNotificationMeta(item: NotificationItem) {
  if (item.title.toLowerCase().includes('fee')) {
    return {
      icon: AlertCircle,
      className: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
    }
  }
  if (item.title.toLowerCase().includes('exam')) {
    return {
      icon: FileText,
      className: 'bg-violet-500/15 text-violet-600 dark:text-violet-400',
    }
  }
  if (item.title.toLowerCase().includes('system')) {
    return {
      icon: Sparkles,
      className: 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
    }
  }
  return {
    icon: Bell,
    className: 'bg-primary/15 text-primary',
  }
}

export function NotificationDropdown() {
  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative rounded-xl">
          <Bell className="h-[18px] w-[18px]" />
          {unreadCount > 0 && (
            <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground ring-2 ring-background">
              {unreadCount}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-[380px] overflow-hidden rounded-2xl border-border/60 bg-popover/95 p-0 shadow-[var(--shadow-premium-lg)] backdrop-blur-xl"
      >
        <div className="border-b border-border/50 bg-muted/30 px-4 py-3.5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15">
                <Bell className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold">Notifications</p>
                <p className="text-xs text-muted-foreground">
                  {unreadCount > 0 ? `${unreadCount} unread` : 'All caught up'}
                </p>
              </div>
            </div>
            {unreadCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="h-8 gap-1.5 rounded-lg text-xs text-muted-foreground hover:text-primary"
              >
                <CheckCheck className="h-3.5 w-3.5" />
                Mark all read
              </Button>
            )}
          </div>
        </div>

        <ScrollArea className="max-h-[320px]">
          <div className="p-2">
            {notifications.map((item) => {
              const meta = getNotificationMeta(item)
              const Icon = meta.icon
              return (
                <button
                  key={item.id}
                  type="button"
                  className={cn(
                    'flex w-full gap-3 rounded-xl p-3 text-left transition-colors hover:bg-muted/60',
                    !item.read && 'bg-primary/[0.04]',
                  )}
                >
                  <div
                    className={cn(
                      'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
                      meta.className,
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold leading-tight">{item.title}</p>
                      {!item.read && (
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary shadow-[0_0_8px] shadow-primary/50" />
                      )}
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {item.message}
                    </p>
                    <p className="mt-1.5 text-[11px] font-medium text-muted-foreground/80">
                      {item.time}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        </ScrollArea>

        <div className="border-t border-border/50 bg-muted/20 p-2">
          <Button
            variant="ghost"
            className="h-9 w-full rounded-xl text-sm font-medium text-primary hover:bg-primary/10"
          >
            View all notifications
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
