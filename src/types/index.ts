import type { LucideIcon } from 'lucide-react'

export type Theme = 'light' | 'dark'

export interface NavItem {
  id: string
  label: string
  icon: LucideIcon
  href?: string
  children?: NavItem[]
}

export interface StatCardData {
  id: string
  title: string
  value: string
  change: number
  trend: 'up' | 'down'
  icon: LucideIcon
  gradient: string
  sparkline?: number[]
  period?: string
}

export interface StudentRow {
  id: string
  name: string
  class: string
  rollNo: string
  status: 'active' | 'inactive' | 'pending'
  joined: string
}

export interface FeePaymentRow {
  id: string
  student: string
  amount: string
  method: string
  date: string
  status: 'paid' | 'pending' | 'overdue'
}

export interface AttendanceRow {
  id: string
  student: string
  class: string
  date: string
  status: 'present' | 'absent' | 'late'
}

export interface ActivityItem {
  id: string
  type: 'admission' | 'payment' | 'attendance' | 'teacher'
  title: string
  description: string
  time: string
}

export interface NotificationItem {
  id: string
  title: string
  message: string
  time: string
  read: boolean
}

export interface MessageItem {
  id: string
  sender: string
  preview: string
  time: string
  unread: boolean
}
