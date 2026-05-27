import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, ChevronLeft, GraduationCap, Search } from 'lucide-react'
import { navigationItems } from '@/data/navigation'
import type { NavItem } from '@/types'
import { cn } from '@/utils/cn'
import { hasActiveChild, isNavActive } from '@/utils/navigation'
import { sidebarTransition, springSnappy, springSmooth, submenuTransition } from '@/utils/motion'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

interface SidebarProps {
  collapsed: boolean
  onToggleCollapse: () => void
  className?: string
}

const navIdleClass =
  'text-sidebar-foreground hover:bg-sidebar-accent/70 hover:text-foreground'

function NavActiveBackground({ layoutId = 'sidebar-nav-active' }: { layoutId?: string }) {
  return (
    <motion.div
      layoutId={layoutId}
      className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/14 via-primary/8 to-transparent shadow-[inset_3px_0_0_0] shadow-primary ring-1 ring-primary/10"
      transition={springSnappy}
      initial={false}
    />
  )
}

function NavLinkItem({
  item,
  collapsed,
  depth = 0,
}: {
  item: NavItem
  collapsed: boolean
  depth?: number
}) {
  const location = useLocation()
  const hasChildren = Boolean(item.children?.length)
  const href = item.href ?? '#'
  const isActive = isNavActive(location.pathname, href)
  const childActive = hasActiveChild(location.pathname, item.children)
  const [open, setOpen] = useState(childActive)

  useEffect(() => {
    if (childActive) setOpen(true)
  }, [childActive, location.pathname])

  const Icon = item.icon

  if (hasChildren) {
    return (
      <div className="relative">
        <motion.button
          type="button"
          onClick={() => setOpen((v) => !v)}
          whileTap={{ scale: 0.98 }}
          className={cn(
            'group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-300',
            (isActive || childActive) && 'text-primary',
            !(isActive || childActive) && navIdleClass,
          )}
        >
          {(isActive || childActive) && <NavActiveBackground />}
          <Icon className="relative z-10 h-[18px] w-[18px] shrink-0 opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
          {!collapsed && (
            <>
              <span className="relative z-10 flex-1 text-left">{item.label}</span>
              <motion.span
                animate={{ rotate: open ? 180 : 0 }}
                transition={springSnappy}
                className="relative z-10"
              >
                <ChevronDown className="h-4 w-4 opacity-60" />
              </motion.span>
            </>
          )}
        </motion.button>
        <AnimatePresence initial={false}>
          {open && !collapsed && (
            <motion.div
              {...submenuTransition}
              className="overflow-hidden"
            >
              <motion.div
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -6 }}
                transition={{ ...springSmooth, delay: 0.05 }}
                className="ml-3 mt-1 space-y-0.5 border-l border-primary/20 pl-3"
              >
                {item.children?.map((child, i) => (
                  <motion.div
                    key={child.id}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...springSmooth, delay: i * 0.03 }}
                  >
                    <NavLinkItem item={child} collapsed={collapsed} depth={depth + 1} />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  return (
    <motion.div whileTap={{ scale: 0.98 }} className="relative">
      <Link
        to={href}
        className={cn(
          'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-300',
          isActive && 'text-primary',
          !isActive && navIdleClass,
          depth > 0 && 'py-2 text-[13px]',
        )}
        title={collapsed ? item.label : undefined}
      >
        {isActive && <NavActiveBackground layoutId={depth > 0 ? 'sidebar-nav-active-sub' : 'sidebar-nav-active'} />}
        <Icon className="relative z-10 h-[18px] w-[18px] shrink-0 opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
        {!collapsed && (
          <motion.span
            initial={false}
            animate={{ opacity: 1, x: 0 }}
            className="relative z-10 truncate"
          >
            {item.label}
          </motion.span>
        )}
        {isActive && !collapsed && (
          <motion.span
            layoutId="sidebar-active-pill"
            className="relative z-10 ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_8px] shadow-primary/50"
            transition={springSnappy}
          />
        )}
      </Link>
    </motion.div>
  )
}

export function Sidebar({ collapsed, onToggleCollapse, className }: SidebarProps) {
  const [query, setQuery] = useState('')

  const filteredNav = useMemo(() => {
    if (!query.trim()) return navigationItems
    const q = query.toLowerCase()
    return navigationItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.children?.some((c) => c.label.toLowerCase().includes(q)),
    )
  }, [query])

  return (
    <aside
      className={cn(
        'fixed top-0 left-0 z-50 hidden h-[100dvh] max-h-[100vh] min-h-[100vh] flex-col overflow-hidden border-r border-sidebar-border bg-sidebar sidebar-glow transition-[width] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] lg:flex',
        collapsed ? 'w-[72px]' : 'w-[280px]',
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/[0.04] via-transparent to-primary/[0.02]"
        aria-hidden
      />

      <div className="relative flex h-16 shrink-0 items-center gap-3 border-b border-sidebar-border/80 px-4">
        <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[oklch(0.62_0.18_200)] text-primary-foreground shadow-lg shadow-primary/25">
          <GraduationCap className="h-5 w-5" />
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-sidebar bg-emerald-400" />
        </div>
        <AnimatePresence mode="wait">
          {!collapsed && (
            <motion.div
              key="brand"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={sidebarTransition}
              className="min-w-0"
            >
              <p className="truncate text-sm font-bold tracking-tight">EduSphere</p>
              <p className="truncate text-[11px] text-muted-foreground">Enterprise Suite</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={sidebarTransition}
            className="relative shrink-0 overflow-hidden px-3 py-3"
          >
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search menu..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="h-9 border-sidebar-border/80 bg-background/60 pl-9 shadow-sm backdrop-blur-sm transition-shadow duration-300 focus:shadow-md"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!collapsed && (
        <div className="relative shrink-0 px-4 pb-2">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/80">
            Navigation
          </p>
        </div>
      )}

      <ScrollArea className="relative min-h-0 flex-1 px-3">
        <nav className="space-y-0.5 pb-4">
          {filteredNav.map((item) => (
            <NavLinkItem key={item.id} item={item} collapsed={collapsed} />
          ))}
        </nav>
      </ScrollArea>

      <Separator className="relative shrink-0 bg-sidebar-border/80" />

      <div className="relative shrink-0 p-3">
        <Button
          variant="ghost"
          size={collapsed ? 'icon' : 'default'}
          onClick={onToggleCollapse}
          className={cn(
            'w-full text-muted-foreground transition-colors duration-300 hover:bg-sidebar-accent hover:text-foreground',
            !collapsed && 'justify-start gap-2',
          )}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <motion.span
            animate={{ rotate: collapsed ? 180 : 0 }}
            transition={sidebarTransition}
          >
            <ChevronLeft className="h-4 w-4" />
          </motion.span>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={sidebarTransition}
                className="overflow-hidden text-sm"
              >
                Collapse
              </motion.span>
            )}
          </AnimatePresence>
        </Button>
      </div>
    </aside>
  )
}
