
import {
  FileText,
  Clock3,
  CircleCheck,
  XCircle,
} from "lucide-react"

const ApplicationStats = ({ stats: serverStats, applications = [] }) => {
  const total = serverStats?.total ?? applications.length
  const pending =
    serverStats !== undefined
      ? (serverStats.submitted || 0) + (serverStats.underReview || 0)
      : applications.filter(
          (application) =>
            application.status === "submitted" ||
            application.status === "under-review"
        ).length
  const approved =
    serverStats?.approved ??
    applications.filter((application) => application.status === "approved")
      .length
  const rejected =
    serverStats?.rejected ??
    applications.filter((application) => application.status === "rejected")
      .length

  const stats = [
    {
      title: "Total Applications",
      value: total,
      description: "Total submitted applications",
      icon: FileText,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      title: "Pending Review",
      value: pending,
      description: "Awaiting administrative review",
      icon: Clock3,
      iconBg: "bg-amber-50",
      iconColor: "text-amber-600",
    },
    {
      title: "Approved",
      value: approved,
      description: "Applications approved",
      icon: CircleCheck,
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
    },
    {
      title: "Rejected",
      value: rejected,
      description: "Applications not approved",
      icon: XCircle,
      iconBg: "bg-rose-50",
      iconColor: "text-rose-600",
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon

        return (
          <div
            key={stat.title}
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  {stat.title}
                </p>

                <h3 className="mt-3 text-3xl font-semibold tracking-tight text-[#173052]">
                  {stat.value.toLocaleString("en-IN")}
                </h3>
              </div>

              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${stat.iconBg}`}
              >
                <Icon size={21} className={stat.iconColor} />
              </div>
            </div>

            <p className="mt-4 text-xs text-gray-400">
              {stat.description}
            </p>
          </div>
        )
      })}
    </div>
  )
}

export default ApplicationStats
