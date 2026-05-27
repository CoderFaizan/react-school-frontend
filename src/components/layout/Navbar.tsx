import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight, LogOut, Menu, Moon, Search, Settings, Sun, User } from 'lucide-react'
import { MessagesDropdown } from '@/components/layout/MessagesDropdown'
import { NotificationDropdown } from '@/components/layout/NotificationDropdown'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/utils/cn'

interface NavbarProps {
  breadcrumbs: { label: string; href?: string }[]
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  onMenuClick: () => void
  onSidebarToggle: () => void
  sidebarCollapsed?: boolean
}

export function Navbar({
  breadcrumbs,
  theme,
  onToggleTheme,
  onMenuClick,
  onSidebarToggle,
  sidebarCollapsed = false,
}: NavbarProps) {
  return (
    <header className="glass-nav sticky top-0 z-40 shrink-0">
      <div className="flex h-[4.25rem] items-center gap-4 px-4 lg:px-8">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-xl lg:hidden"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="hidden rounded-xl lg:inline-flex"
          onClick={onSidebarToggle}
          aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!sidebarCollapsed}
        >
          <Menu className="h-5 w-5" />
        </Button>

        <nav className="hidden items-center gap-1 text-sm text-muted-foreground md:flex">
          {breadcrumbs.map((crumb, i) => (
            <span key={crumb.label} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-50" />}
              {crumb.href ? (
                <Link
                  to={crumb.href}
                  className={cn(
                    'transition-colors duration-300 hover:text-foreground',
                    i === breadcrumbs.length - 1 && 'font-semibold text-foreground',
                  )}
                >
                  {crumb.label}
                </Link>
              ) : (
                <span
                  className={cn(i === breadcrumbs.length - 1 && 'font-semibold text-foreground')}
                >
                  {crumb.label}
                </span>
              )}
            </span>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search students, teachers..."
              className="h-10 w-56 rounded-xl border-border/60 bg-muted/40 pl-9 shadow-sm backdrop-blur-sm lg:w-80"
            />
          </div>

          <Separator orientation="vertical" className="mx-1 hidden h-6 sm:block" />

          <NotificationDropdown />
          <MessagesDropdown />

          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleTheme}
            className="rounded-xl"
            aria-label="Toggle theme"
          >
            <motion.div
              key={theme}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              {theme === 'light' ? (
                <Moon className="h-[18px] w-[18px]" />
              ) : (
                <Sun className="h-[18px] w-[18px]" />
              )}
            </motion.div>
          </Button>

          <Separator orientation="vertical" className="mx-1 hidden h-6 sm:block" />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-2.5 rounded-xl pl-2 pr-3">
                <Avatar className="h-9 w-9 ring-2 ring-primary/20">
                  <AvatarFallback className="bg-gradient-to-br from-primary/20 to-primary/5 text-sm font-semibold text-primary">
                    AK
                  </AvatarFallback>
                </Avatar>
                <span className="hidden text-sm font-semibold lg:inline">Admin User</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 rounded-2xl">
              <DropdownMenuLabel>
                <div className="font-semibold">Admin User</div>
                <div className="text-xs font-normal text-muted-foreground">admin@edusphere.edu</div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="rounded-lg">
                <User className="mr-2 h-4 w-4" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem className="rounded-lg">
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="rounded-lg text-destructive focus:text-destructive">
                <LogOut className="mr-2 h-4 w-4" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
