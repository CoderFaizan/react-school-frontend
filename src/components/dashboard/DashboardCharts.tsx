import { AttendanceChart } from '@/components/dashboard/AttendanceChart'
import { AdmissionsChart } from '@/components/dashboard/AdmissionsChart'
import { AttendanceTrendChart } from '@/components/dashboard/AttendanceTrendChart'
import { ChartSection } from '@/components/dashboard/chart-shared'
import { EnrollmentByGradeChart } from '@/components/dashboard/EnrollmentByGradeChart'
import { ExamPerformanceChart } from '@/components/dashboard/ExamPerformanceChart'
import { FeeStatusChart } from '@/components/dashboard/FeeStatusChart'
import { LibraryUsageChart } from '@/components/dashboard/LibraryUsageChart'
import { RevenueChart } from '@/components/dashboard/RevenueChart'
import { StaffDepartmentChart } from '@/components/dashboard/StaffDepartmentChart'
import { StudentGrowthChart } from '@/components/dashboard/StudentGrowthChart'
import { WeeklyActivityChart } from '@/components/dashboard/WeeklyActivityChart'

export function DashboardCharts() {
  return (
    <div className="min-w-0 space-y-10">
      <ChartSection
        title="Analytics Overview"
        description="Enrollment, revenue, attendance, and platform activity"
      >
        <StudentGrowthChart />
        <RevenueChart />
        <AttendanceChart />
        <WeeklyActivityChart />
      </ChartSection>

      <ChartSection
        title="Academic & Operations"
        description="Exams, fees, grades, staff, admissions, and library"
      >
        <ExamPerformanceChart />
        <FeeStatusChart />
        <EnrollmentByGradeChart />
        <AttendanceTrendChart />
        <StaffDepartmentChart />
        <AdmissionsChart />
        <LibraryUsageChart />
      </ChartSection>
    </div>
  )
}
