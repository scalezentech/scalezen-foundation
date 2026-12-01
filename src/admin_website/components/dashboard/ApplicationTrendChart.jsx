
import { useState } from "react"
import { TrendingUp } from "lucide-react"

const ApplicationTrendChart = ({ trend = [] }) => {
  const [period, setPeriod] = useState("This Year")

  const visibleData =
    period === "Last 6 Months" ? trend.slice(-6) : trend

  const maxValue = Math.max(
    1,
    ...visibleData.map((item) => item.applications)
  )

  const total = visibleData.reduce(
    (sum, item) => sum + item.applications,
    0
  )

  return (
    <section className="rounded-2xl border border-[#E4ECEB] bg-white p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <h2 className="text-base font-bold text-[#173052]">
            Application Overview
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Application submissions over time
          </p>
        </div>

        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="h-9 rounded-lg border border-[#E4ECEB] bg-white px-3 text-xs font-medium text-slate-600 outline-none focus:border-[#154E56]"
        >
          <option>This Year</option>
          <option>Last 6 Months</option>
        </select>
      </div>

      <div className="mt-6 flex items-end justify-between gap-3">
        <div>
          <h3 className="text-3xl font-bold text-[#173052]">
            {total.toLocaleString("en-IN")}
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Applications in selected period
          </p>
        </div>

        <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-[#E4F0EF] px-2.5 py-1 text-xs font-semibold text-[#154E56]">
          <TrendingUp size={13} />
          Live data
        </span>
      </div>

      {/* Chart */}
      <div className="mt-8">
        {visibleData.length === 0 ? (
          <div className="flex h-52 items-center justify-center rounded-xl border border-dashed border-slate-200 text-sm text-slate-400">
            No submissions recorded yet
          </div>
        ) : (
          <div className="flex h-52 items-end gap-2 sm:gap-4">
            {visibleData.map((item) => {
              const height = Math.max(
                (item.applications / maxValue) * 100,
                5
              )

              return (
                <div
                  key={item.month}
                  className="group flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
                >
                  <div className="relative flex h-full w-full items-end justify-center">
                    <div
                      title={`${item.applications} applications`}
                      style={{ height: `${height}%` }}
                      className="w-full max-w-8 rounded-t-md bg-[#B7D5D0] transition-all duration-300 group-hover:bg-[#154E56]"
                    />
                  </div>

                  <span className="text-[10px] font-medium text-slate-400 sm:text-xs">
                    {item.month}
                  </span>
                </div>
              )
            })}
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center gap-2 border-t border-[#E4ECEB] pt-4">
        <span className="h-2.5 w-2.5 rounded-sm bg-[#154E56]" />
        <span className="text-xs text-slate-500">
          Application submissions
        </span>
      </div>
    </section>
  )
}

export default ApplicationTrendChart
