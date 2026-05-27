import {
  GraduationCap,
  Users,
  DollarSign,
  ClipboardCheck,
  AlertCircle,
  UserPlus,
} from 'lucide-react'
import type {
  ActivityItem,
  AttendanceRow,
  FeePaymentRow,
  NotificationItem,
  MessageItem,
  StatCardData,
  StudentRow,
} from '@/types'

export const statCards: StatCardData[] = [
  {
    id: 'students',
    title: 'Total Students',
    value: '2,847',
    change: 12.5,
    trend: 'up',
    icon: GraduationCap,
    gradient: 'from-violet-500/20 to-indigo-500/10',
    sparkline: [2100, 2250, 2380, 2450, 2580, 2720, 2847],
    period: 'vs last month',
  },
  {
    id: 'teachers',
    title: 'Teachers',
    value: '186',
    change: 4.2,
    trend: 'up',
    icon: Users,
    gradient: 'from-sky-500/20 to-cyan-500/10',
    sparkline: [168, 172, 175, 178, 180, 183, 186],
    period: 'vs last month',
  },
  {
    id: 'revenue',
    title: 'Revenue',
    value: '$428K',
    change: 18.3,
    trend: 'up',
    icon: DollarSign,
    gradient: 'from-emerald-500/20 to-teal-500/10',
    sparkline: [52, 61, 58, 72, 68, 85, 92],
    period: 'vs last month',
  },
  {
    id: 'attendance',
    title: 'Attendance',
    value: '94.2%',
    change: 2.1,
    trend: 'up',
    icon: ClipboardCheck,
    gradient: 'from-amber-500/20 to-orange-500/10',
    sparkline: [91.2, 92.5, 93.1, 92.8, 93.6, 94.0, 94.2],
    period: 'vs last week',
  },
  {
    id: 'pending-fees',
    title: 'Pending Fees',
    value: '$32.4K',
    change: 8.4,
    trend: 'down',
    icon: AlertCircle,
    gradient: 'from-rose-500/20 to-pink-500/10',
    sparkline: [42, 38, 36, 35, 34, 33, 32.4],
    period: 'vs last month',
  },
  {
    id: 'admissions',
    title: 'New Admissions',
    value: '124',
    change: 22.8,
    trend: 'up',
    icon: UserPlus,
    gradient: 'from-purple-500/20 to-fuchsia-500/10',
    sparkline: [45, 52, 68, 71, 89, 95, 124],
    period: 'vs last month',
  },
]

export const studentGrowthData = [
  { month: 'Jan', students: 2100 },
  { month: 'Feb', students: 2250 },
  { month: 'Mar', students: 2380 },
  { month: 'Apr', students: 2450 },
  { month: 'May', students: 2580 },
  { month: 'Jun', students: 2720 },
  { month: 'Jul', students: 2847 },
]

export const revenueData = [
  { month: 'Jan', revenue: 52000 },
  { month: 'Feb', revenue: 61000 },
  { month: 'Mar', revenue: 58000 },
  { month: 'Apr', revenue: 72000 },
  { month: 'May', revenue: 68000 },
  { month: 'Jun', revenue: 85000 },
  { month: 'Jul', revenue: 92000 },
]

export const attendancePieData = [
  { name: 'Present', value: 2680, color: 'var(--chart-3)' },
  { name: 'Absent', value: 98, color: 'var(--chart-5)' },
  { name: 'Late', value: 69, color: 'var(--chart-4)' },
]

export const weeklyActivityData = [
  { day: 'Mon', activity: 420 },
  { day: 'Tue', activity: 380 },
  { day: 'Wed', activity: 510 },
  { day: 'Thu', activity: 470 },
  { day: 'Fri', activity: 620 },
  { day: 'Sat', activity: 290 },
  { day: 'Sun', activity: 180 },
]

export const examPerformanceData = [
  { subject: 'Math', score: 78, passRate: 92 },
  { subject: 'Science', score: 82, passRate: 94 },
  { subject: 'English', score: 85, passRate: 96 },
  { subject: 'History', score: 74, passRate: 88 },
  { subject: 'Arts', score: 88, passRate: 98 },
  { subject: 'CS', score: 91, passRate: 99 },
]

export const feeStatusData = [
  { name: 'Paid', value: 3842 },
  { name: 'Pending', value: 412 },
  { name: 'Overdue', value: 186 },
]

export const enrollmentByGradeData = [
  { grade: 'Grade 6', students: 320 },
  { grade: 'Grade 7', students: 385 },
  { grade: 'Grade 8', students: 410 },
  { grade: 'Grade 9', students: 445 },
  { grade: 'Grade 10', students: 468 },
  { grade: 'Grade 11', students: 398 },
  { grade: 'Grade 12', students: 421 },
]

export const attendanceTrendData = [
  { month: 'Jan', rate: 91.2 },
  { month: 'Feb', rate: 92.5 },
  { month: 'Mar', rate: 93.1 },
  { month: 'Apr', rate: 92.8 },
  { month: 'May', rate: 93.6 },
  { month: 'Jun', rate: 94.0 },
  { month: 'Jul', rate: 94.2 },
]

export const staffByDepartmentData = [
  { name: 'Science', value: 42 },
  { name: 'Mathematics', value: 28 },
  { name: 'Languages', value: 35 },
  { name: 'Arts', value: 22 },
  { name: 'Admin', value: 31 },
  { name: 'Sports', value: 18 },
]

export const admissionsData = [
  { month: 'Jan', applications: 45, enrolled: 32 },
  { month: 'Feb', applications: 52, enrolled: 38 },
  { month: 'Mar', applications: 68, enrolled: 48 },
  { month: 'Apr', applications: 71, enrolled: 55 },
  { month: 'May', applications: 89, enrolled: 62 },
  { month: 'Jun', applications: 95, enrolled: 71 },
  { month: 'Jul', applications: 102, enrolled: 78 },
]

export const libraryUsageData = [
  { month: 'Jan', books: 1240, digital: 890 },
  { month: 'Feb', books: 1380, digital: 1020 },
  { month: 'Mar', books: 1520, digital: 1180 },
  { month: 'Apr', books: 1450, digital: 1250 },
  { month: 'May', books: 1680, digital: 1420 },
  { month: 'Jun', books: 1820, digital: 1580 },
  { month: 'Jul', books: 1950, digital: 1720 },
]

export const recentStudents: StudentRow[] = [
  { id: '1', name: 'Emma Wilson', class: 'Grade 10-A', rollNo: 'ST-2841', status: 'active', joined: 'May 24, 2026' },
  { id: '2', name: 'James Chen', class: 'Grade 9-B', rollNo: 'ST-2840', status: 'active', joined: 'May 23, 2026' },
  { id: '3', name: 'Sofia Martinez', class: 'Grade 11-C', rollNo: 'ST-2839', status: 'pending', joined: 'May 22, 2026' },
  { id: '4', name: 'Liam O\'Brien', class: 'Grade 8-A', rollNo: 'ST-2838', status: 'active', joined: 'May 21, 2026' },
  { id: '5', name: 'Aisha Khan', class: 'Grade 12-A', rollNo: 'ST-2837', status: 'inactive', joined: 'May 20, 2026' },
]

export const feePayments: FeePaymentRow[] = [
  { id: '1', student: 'Emma Wilson', amount: '$1,200', method: 'Card', date: 'May 26, 2026', status: 'paid' },
  { id: '2', student: 'James Chen', amount: '$950', method: 'Bank', date: 'May 25, 2026', status: 'paid' },
  { id: '3', student: 'Sofia Martinez', amount: '$1,100', method: 'Cash', date: 'May 24, 2026', status: 'pending' },
  { id: '4', student: 'Liam O\'Brien', amount: '$800', method: 'Card', date: 'May 23, 2026', status: 'overdue' },
  { id: '5', student: 'Aisha Khan', amount: '$1,350', method: 'Bank', date: 'May 22, 2026', status: 'paid' },
]

export const attendanceRecords: AttendanceRow[] = [
  { id: '1', student: 'Emma Wilson', class: 'Grade 10-A', date: 'May 27, 2026', status: 'present' },
  { id: '2', student: 'James Chen', class: 'Grade 9-B', date: 'May 27, 2026', status: 'present' },
  { id: '3', student: 'Sofia Martinez', class: 'Grade 11-C', date: 'May 27, 2026', status: 'late' },
  { id: '4', student: 'Liam O\'Brien', class: 'Grade 8-A', date: 'May 27, 2026', status: 'absent' },
  { id: '5', student: 'Aisha Khan', class: 'Grade 12-A', date: 'May 27, 2026', status: 'present' },
]

export const recentActivity: ActivityItem[] = [
  {
    id: '1',
    type: 'admission',
    title: 'New admission',
    description: 'Sofia Martinez enrolled in Grade 11-C',
    time: '2 hours ago',
  },
  {
    id: '2',
    type: 'payment',
    title: 'Fee payment received',
    description: 'Emma Wilson paid $1,200 via Card',
    time: '4 hours ago',
  },
  {
    id: '3',
    type: 'attendance',
    title: 'Attendance marked',
    description: 'Grade 10-A — 94% present today',
    time: '6 hours ago',
  },
  {
    id: '4',
    type: 'teacher',
    title: 'Teacher update',
    description: 'Dr. Sarah Johnson assigned to Physics',
    time: '8 hours ago',
  },
  {
    id: '5',
    type: 'admission',
    title: 'New admission',
    description: 'James Chen enrolled in Grade 9-B',
    time: '1 day ago',
  },
]

export const notifications: NotificationItem[] = [
  { id: '1', title: 'Fee reminder', message: '15 students have overdue fees', time: '5m ago', read: false },
  { id: '2', title: 'Exam schedule', message: 'Mid-term exams start next week', time: '1h ago', read: false },
  { id: '3', title: 'System update', message: 'Dashboard v2.1 deployed successfully', time: '3h ago', read: true },
]

export const messages: MessageItem[] = [
  { id: '1', sender: 'Dr. Sarah Johnson', preview: 'Can we discuss the science lab schedule?', time: '10m ago', unread: true },
  { id: '2', sender: 'Parent — Emma Wilson', preview: 'Thank you for the progress report', time: '2h ago', unread: true },
  { id: '3', sender: 'Admin Office', preview: 'Staff meeting rescheduled to Friday', time: '5h ago', unread: false },
]
