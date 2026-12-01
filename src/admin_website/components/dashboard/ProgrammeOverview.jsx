
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

const ProgrammeOverview = ({ programmes = [] }) => {
  const maxApps = Math.max(1, ...programmes.map((p) => p.applications || 0))

  return (
    <section className="rounded-2xl border border-[#E4ECEB] bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-[#173052]">
            Programme Overview
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Application activity by programme
          </p>
        </div>

        <Link
          to="/admin/programs"
          aria-label="View all programmes"
          className="rounded-lg p-2 text-[#154E56] transition hover:bg-[#E4F0EF]"
        >
          <ArrowRight size={18} />
        </Link>
      </div>

      <div className="mt-6 space-y-6">
        {programmes.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-400">
            No programmes created yet
          </p>
        ) : (
          programmes.map((programme) => {
            const percentage = programme.applications
              ? Math.max((programme.applications / maxApps) * 100, 8)
              : 0

            return (
              <div key={programme.id || programme.slug}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-[#173052]">
                      {programme.name}
                    </h3>

                    <p className="mt-1 text-xs text-slate-400">
                      {programme.category}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize ${
                      programme.status === "active"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {programme.status}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-600">
                    {programme.applications} applications
                  </span>

                  <span className="capitalize text-slate-400">
                    {programme.visibility}
                  </span>
                </div>

                <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#EEF3F2]">
                  <div
                    style={{ width: `${percentage}%` }}
                    className="h-full rounded-full bg-[#154E56] transition-all"
                  />
                </div>
              </div>
            )
          })
        )}
      </div>

      <Link
        to="/admin/programs"
        className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-[#DCE8E6] py-2.5 text-sm font-semibold text-[#154E56] transition hover:bg-[#F3F8F7]"
      >
        Manage Programmes
        <ArrowRight size={15} />
      </Link>
    </section>
  )
}

export default ProgrammeOverview
