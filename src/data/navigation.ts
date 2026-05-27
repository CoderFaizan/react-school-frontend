import {
  LayoutDashboard,
  GraduationCap,
  Users,
  UserCircle,
  ClipboardCheck,
  FileText,
  Wallet,
  Calculator,
  BookOpen,
  Bus,
  Building2,
  Briefcase,
  Banknote,
  BarChart3,
  Settings,
} from 'lucide-react'
import type { NavItem } from '@/types'

export const navigationItems: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    href: '/',
  },
  {
    id: 'students',
    label: 'Students',
    icon: GraduationCap,
    href: '/students',
    children: [
      { id: 'all-students', label: 'All Students', icon: GraduationCap, href: '/students' },
      { id: 'admissions', label: 'Admissions', icon: GraduationCap, href: '/students/admissions' },
      { id: 'classes', label: 'Classes', icon: GraduationCap, href: '/students/classes' },
    ],
  },
  {
    id: 'teachers',
    label: 'Teachers',
    icon: Users,
    href: '/teachers',
    children: [
      { id: 'all-teachers', label: 'All Teachers', icon: Users, href: '/teachers' },
      { id: 'departments', label: 'Departments', icon: Users, href: '/teachers/departments' },
    ],
  },
  {
    id: 'parents',
    label: 'Parents',
    icon: UserCircle,
    href: '/parents',
  },
  {
    id: 'attendance',
    label: 'Attendance',
    icon: ClipboardCheck,
    href: '/attendance',
    children: [
      { id: 'daily', label: 'Daily Attendance', icon: ClipboardCheck, href: '/attendance' },
      { id: 'reports', label: 'Reports', icon: ClipboardCheck, href: '/attendance/reports' },
    ],
  },
  {
    id: 'exams',
    label: 'Exams',
    icon: FileText,
    href: '/exams',
    children: [
      { id: 'schedule', label: 'Schedule', icon: FileText, href: '/exams' },
      { id: 'results', label: 'Results', icon: FileText, href: '/exams/results' },
    ],
  },
  {
    id: 'fees',
    label: 'Fees',
    icon: Wallet,
    href: '/fees',
    children: [
      { id: 'collections', label: 'Collections', icon: Wallet, href: '/fees' },
      { id: 'invoices', label: 'Invoices', icon: Wallet, href: '/fees/invoices' },
    ],
  },
  {
    id: 'accounting',
    label: 'Accounting',
    icon: Calculator,
    href: '/accounting',
  },
  {
    id: 'library',
    label: 'Library',
    icon: BookOpen,
    href: '/library',
  },
  {
    id: 'transport',
    label: 'Transport',
    icon: Bus,
    href: '/transport',
  },
  {
    id: 'hostel',
    label: 'Hostel',
    icon: Building2,
    href: '/hostel',
  },
  {
    id: 'hr',
    label: 'HR Management',
    icon: Briefcase,
    href: '/hr',
  },
  {
    id: 'payroll',
    label: 'Payroll',
    icon: Banknote,
    href: '/payroll',
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: BarChart3,
    href: '/reports',
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    href: '/settings',
  },
]
