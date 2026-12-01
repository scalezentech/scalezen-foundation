
import {
  GraduationCap,
  CircleCheck,
  Eye,
  EyeOff,
} from "lucide-react"

const ProgrammeStats = ({ summary, programmes = [] }) => {
  const total = summary?.total ?? programmes.length
  const active =
    summary?.active ??
    programmes.filter((programme) => programme.status === "active").length
  const published =
    summary?.published ??
    programmes.filter((programme) => programme.visibility === "published").length
  const draft =
    summary?.draft ??
    programmes.filter((programme) => programme.visibility === "draft").length

  const stats = [
    {
      title: "Total Programmes",
      value: total,
      description: "All listed programmes",
      icon: GraduationCap,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      title: "Active Programmes",
      value: active,
      description: "Currently active programmes",
      icon: CircleCheck,
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
    },
    {
      title: "Published",
      value: published,
      description: "Visible on public website",
      icon: Eye,
      iconBg: "bg-teal-50",
      iconColor: "text-teal-600",
    },
    {
      title: "Drafts",
      value: draft,
      description: "Not visible to public",
      icon: EyeOff,
      iconBg: "bg-amber-50",
      iconColor: "text-amber-600",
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

export default ProgrammeStats
