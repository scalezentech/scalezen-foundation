

import DashboardStats from "../components/dashboard/DashboardStats"
import ApplicationTrendChart from "../components/dashboard/ApplicationTrendChart"
import RecentApplications from "../components/dashboard/RecentApplications"
import ProgrammeOverview from "../components/dashboard/ProgrammeOverview"
import DashboardHeader from "../components/dashboard/DashboardHeader"

const AdminDashboardPage = () => {
  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-6">

      {/* Header */}
      <DashboardHeader />

      {/* Summary Cards */}
      <DashboardStats />

      {/* Charts and Programme Overview */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ApplicationTrendChart />
        </div>

        <ProgrammeOverview />
      </div>

      {/* Recent Applications */}
      <RecentApplications />

    </div>
  )
}

export default AdminDashboardPage
