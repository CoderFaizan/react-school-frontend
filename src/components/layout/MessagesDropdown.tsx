import { MessageSquare, Send } from 'lucide-react'
import { messages } from '@/data/dashboard'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/utils/cn'

function getInitials(name: string) {
  return name
    .split(/[\s—-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()
}

export function MessagesDropdown() {
  const unreadCount = messages.filter((m) => m.unread).length

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative rounded-xl">
          <MessageSquare className="h-[18px] w-[18px]" />
          {unreadCount > 0 && (
            <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-white ring-2 ring-background">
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
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15">
                <MessageSquare className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <p className="text-sm font-semibold">Messages</p>
                <p className="text-xs text-muted-foreground">
                  {unreadCount > 0 ? `${unreadCount} new messages` : 'Inbox up to date'}
                </p>
              </div>
            </div>
            <Button
              size="sm"
              className="h-8 gap-1.5 rounded-lg px-3 text-xs shadow-sm"
            >
              <Send className="h-3.5 w-3.5" />
              Compose
            </Button>
          </div>
        </div>

        <ScrollArea className="max-h-[320px]">
          <div className="p-2">
            {messages.map((item) => (
              <button
                key={item.id}
                type="button"
                className={cn(
                  'flex w-full gap-3 rounded-xl p-3 text-left transition-colors hover:bg-muted/60',
                  item.unread && 'bg-emerald-500/[0.06]',
                )}
              >
                <Avatar className="h-10 w-10 shrink-0 ring-2 ring-background">
                  <AvatarFallback
                    className={cn(
                      'text-xs font-semibold',
                      item.unread
                        ? 'bg-gradient-to-br from-emerald-500/25 to-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                        : 'bg-muted text-muted-foreground',
                    )}
                  >
                    {getInitials(item.sender)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p
                      className={cn(
                        'truncate text-sm',
                        item.unread ? 'font-semibold' : 'font-medium text-foreground/90',
                      )}
                    >
                      {item.sender}
                    </p>
                    <span className="shrink-0 text-[11px] text-muted-foreground">{item.time}</span>
                  </div>
                  <p
                    className={cn(
                      'mt-1 line-clamp-2 text-xs leading-relaxed',
                      item.unread ? 'text-foreground/80' : 'text-muted-foreground',
                    )}
                  >
                    {item.preview}
                  </p>
                  {item.unread && (
                    <span className="mt-2 inline-flex items-center rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                      New
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>

        <div className="border-t border-border/50 bg-muted/20 p-2">
          <Button
            variant="ghost"
            className="h-9 w-full rounded-xl text-sm font-medium text-emerald-700 hover:bg-emerald-500/10 dark:text-emerald-400"
          >
            Open inbox
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
