import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { navigationItems } from '@/data/navigation'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/utils/cn'
import { isNavActive } from '@/utils/navigation'
import { springSnappy, springSmooth } from '@/utils/motion'

interface MobileSidebarProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function MobileSidebar({ open, onOpenChange }: MobileSidebarProps) {
  const location = useLocation()

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="h-[100dvh] max-h-[100vh] w-[280px] p-0">
        <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[oklch(0.65_0.18_200)] text-primary-foreground">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold">EduSphere</p>
            <p className="text-[11px] text-muted-foreground">School Management</p>
          </div>
        </div>
        <ScrollArea className="h-[calc(100dvh-4rem)]">
          <nav className="space-y-1 p-3">
            {navigationItems.map((item, i) => {
              const Icon = item.icon
              const href = item.href ?? '/'
              const isActive = isNavActive(location.pathname, href)

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ ...springSmooth, delay: open ? i * 0.04 : 0 }}
                >
                  <Link
                    to={href}
                    onClick={() => onOpenChange(false)}
                    className={cn(
                      'relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-300',
                      isActive ? 'text-primary' : 'text-sidebar-foreground hover:bg-sidebar-accent/70',
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="mobile-nav-active"
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/14 via-primary/8 to-transparent shadow-[inset_3px_0_0_0] shadow-primary ring-1 ring-primary/10"
                        transition={springSnappy}
                      />
                    )}
                    <Icon className="relative z-10 h-[18px] w-[18px]" />
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                </motion.div>
              )
            })}
          </nav>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  )
}
