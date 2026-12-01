
import {
  FileText,
  Clock3,
  CircleCheck,
  GraduationCap,
} from "lucide-react"

const iconMap = {
  applications: FileText,
  pending: Clock3,
  approved: CircleCheck,
  programmes: GraduationCap,
}

const DashboardStats = ({ stats, isLoading }) => {
  const cards = [
    {
      title: "Total Applications",
      value: isLoading ? "—" : (stats?.totalApplications ?? 0).toLocaleString("en-IN"),
      badge: "All submissions",
      description: "Recorded in database",
      icon: "applications",
    },
    {
      title: "Pending Reviews",
      value: isLoading ? "—" : (stats?.pendingReviews ?? 0).toLocaleString("en-IN"),
      badge: "Submitted / Under review",
      description: "Require administrative attention",
      icon: "pending",
    },
    {
      title: "Approved Applications",
      value: isLoading ? "—" : (stats?.approvedApplications ?? 0).toLocaleString("en-IN"),
      badge: "Verified",
      description: "Approved across programmes",
      icon: "approved",
    },
    {
      title: "Active Programmes",
      value: isLoading ? "—" : String(stats?.activeProgrammes ?? 0).padStart(2, "0"),
      badge: `${stats?.publishedProgrammes ?? 0} published`,
      description: `Of ${stats?.totalProgrammes ?? 0} total listed`,
      icon: "programmes",
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((stat) => {
        const Icon = iconMap[stat.icon]

        return (
          <div
            key={stat.title}
            className="rounded-2xl border border-[#E4ECEB] bg-white p-5 transition hover:border-[#B7CDCA] hover:shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>

                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#173052]">
                  {stat.value}
                </h2>
              </div>

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E4F0EF] text-[#154E56]">
                <Icon size={21} />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[#154E56]">
                {stat.badge}
              </span>

              <span className="text-xs text-slate-400">
                {stat.description}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default DashboardStats
