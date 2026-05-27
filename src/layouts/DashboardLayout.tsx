import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import { Sidebar } from '@/components/layout/Sidebar'
import { MobileSidebar } from '@/components/layout/MobileSidebar'
import { Navbar } from '@/components/layout/Navbar'
import { useNavigationProgress } from '@/contexts/NavigationProgressContext'
import { useSidebar } from '@/hooks/useSidebar'
import { useTheme } from '@/hooks/useTheme'
import { pageTransition } from '@/utils/motion'

const SIDEBAR_EXPANDED = 280
const SIDEBAR_COLLAPSED = 72

const routeLabels: Record<string, string> = {
  '/': 'Dashboard',
  '/students': 'Students',
  '/teachers': 'Teachers',
  '/parents': 'Parents',
  '/attendance': 'Attendance',
  '/exams': 'Exams',
  '/fees': 'Fees',
  '/accounting': 'Accounting',
  '/library': 'Library',
  '/transport': 'Transport',
  '/hostel': 'Hostel',
  '/hr': 'HR Management',
  '/payroll': 'Payroll',
  '/reports': 'Reports',
  '/settings': 'Settings',
}

function getBreadcrumbs(pathname: string): { label: string; href?: string }[] {
  const segments = pathname.split('/').filter(Boolean)
  if (segments.length === 0) {
    return [{ label: 'Home', href: '/' }, { label: 'Dashboard' }]
  }
  const crumbs: { label: string; href?: string }[] = [{ label: 'Home', href: '/' }]
  let path = ''
  segments.forEach((seg, i) => {
    path += `/${seg}`
    const label = routeLabels[path] ?? seg.charAt(0).toUpperCase() + seg.slice(1)
    const crumb: { label: string; href?: string } = { label }
    if (i < segments.length - 1) crumb.href = path
    crumbs.push(crumb)
  })
  return crumbs
}

export function DashboardLayout() {
  const location = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const { isNavigating } = useNavigationProgress()
  const { theme, toggleTheme } = useTheme()
  const { collapsed, mobileOpen, toggleCollapsed, setMobileOpen } = useSidebar()
  const breadcrumbs = getBreadcrumbs(location.pathname)
  const sidebarWidth = collapsed ? SIDEBAR_COLLAPSED : SIDEBAR_EXPANDED

  useEffect(() => {
    if (!isNavigating) {
      mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [location.pathname, isNavigating])

  return (
    <div className="relative min-h-[100dvh]">
      <Sidebar collapsed={collapsed} onToggleCollapse={toggleCollapsed} />
      <MobileSidebar open={mobileOpen} onOpenChange={setMobileOpen} />

      <div
        className={cn(
          'main-shell flex min-h-[100dvh] min-w-0 flex-col overflow-x-hidden transition-[margin-left] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]',
        )}
        style={{ marginLeft: sidebarWidth }}
      >
        <Navbar
          breadcrumbs={breadcrumbs}
          theme={theme}
          onToggleTheme={toggleTheme}
          onMenuClick={() => setMobileOpen(true)}
          onSidebarToggle={toggleCollapsed}
          sidebarCollapsed={collapsed}
        />

        <main ref={mainRef} className="dashboard-shell flex-1 overflow-x-hidden overflow-y-auto scroll-smooth">
          <div className="mx-auto min-w-0 max-w-[1600px] p-4 lg:p-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={location.pathname}
                initial={pageTransition.initial}
                animate={{
                  ...pageTransition.animate,
                  opacity: isNavigating ? 0.85 : 1,
                }}
                exit={pageTransition.exit}
                transition={{
                  ...pageTransition.transition,
                  opacity: { duration: 0.2 },
                }}
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  )
}
