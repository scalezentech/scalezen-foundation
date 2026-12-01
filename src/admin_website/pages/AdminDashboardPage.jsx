

import { useQuery } from "@tanstack/react-query"
import { adminApi } from "../../services/foundationApi"
import DashboardStats from "../components/dashboard/DashboardStats"
import ApplicationTrendChart from "../components/dashboard/ApplicationTrendChart"
import RecentApplications from "../components/dashboard/RecentApplications"
import ProgrammeOverview from "../components/dashboard/ProgrammeOverview"
import DashboardHeader from "../components/dashboard/DashboardHeader"

const AdminDashboardPage = () => {
  const { data, isPending } = useQuery({
    queryKey: ["admin", "dashboard"],
    queryFn: adminApi.getDashboard,
  })

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-6">

      {/* Header */}
      <DashboardHeader />

      {/* Summary Cards */}
      <DashboardStats stats={data?.stats} isLoading={isPending} />

      {/* Charts and Programme Overview */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ApplicationTrendChart trend={data?.applicationTrend || []} />
        </div>

        <ProgrammeOverview programmes={data?.programmeOverview || []} />
      </div>

      {/* Recent Applications */}
      <RecentApplications applications={data?.recentApplications || []} />

    </div>
  )
}

export default AdminDashboardPage
