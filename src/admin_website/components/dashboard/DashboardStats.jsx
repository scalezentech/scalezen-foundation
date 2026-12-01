
import {
  FileText,
  Clock3,
  CircleCheck,
  GraduationCap,
  TrendingUp,
} from "lucide-react"
import { dashboardStats } from "../../data/dashboardData"

const iconMap = {
  applications: FileText,
  pending: Clock3,
  approved: CircleCheck,
  programmes: GraduationCap,
}

const DashboardStats = () => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {dashboardStats.map((stat) => {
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
              {stat.trend === "up" ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                  <TrendingUp size={13} />
                  {stat.change}
                </span>
              ) : (
                <span className="text-xs font-semibold text-[#154E56]">
                  {stat.change}
                </span>
              )}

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
