
import { useEffect, useRef, useState } from "react"
import { TrendingUp } from "lucide-react"

const ApplicationTrendChart = ({ trend = [] }) => {
  const [period, setPeriod] = useState("This Year")
  const [hoveredKey, setHoveredKey] = useState(null)
  const [selectedKey, setSelectedKey] = useState(null)
  const chartRef = useRef(null)

  useEffect(() => {
    if (!selectedKey) return undefined

    const handleOutsideClick = (event) => {
      if (chartRef.current && !chartRef.current.contains(event.target)) {
        setSelectedKey(null)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedKey(null)
      }
    }

    document.addEventListener("mousedown", handleOutsideClick)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [selectedKey])

  const activeKey = hoveredKey || selectedKey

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
      <div ref={chartRef} className="mt-8">
        {visibleData.length === 0 ? (
          <div className="flex h-52 items-center justify-center rounded-xl border border-dashed border-slate-200 text-sm text-slate-400">
            No submissions recorded yet
          </div>
        ) : (
          <div className="flex h-52 items-end gap-2 sm:gap-4">
            {visibleData.map((item, idx) => {
              const barKey = item.monthKey || item.month
              const height = Math.max(
                (item.applications / maxValue) * 100,
                5
              )
              const isOpen = activeKey === barKey
              const sharePct = total
                ? Math.round((item.applications / total) * 100)
                : 0
              const alignClass =
                visibleData.length > 1 && idx === 0
                  ? "left-0"
                  : visibleData.length > 1 && idx === visibleData.length - 1
                    ? "right-0"
                    : "left-1/2 -translate-x-1/2"

              return (
                <div
                  key={barKey}
                  className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
                >
                  <div className="relative flex h-full w-full items-end justify-center">
                    <div
                      role="button"
                      tabIndex={0}
                      aria-expanded={isOpen}
                      aria-label={`${item.fullMonth || item.month}: ${item.applications} applications`}
                      onMouseEnter={() => setHoveredKey(barKey)}
                      onMouseLeave={() => setHoveredKey(null)}
                      onClick={() =>
                        setSelectedKey((prev) => (prev === barKey ? null : barKey))
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault()
                          setSelectedKey((prev) =>
                            prev === barKey ? null : barKey
                          )
                        }
                      }}
                      onFocus={() => setHoveredKey(barKey)}
                      onBlur={() => setHoveredKey(null)}
                      style={{ height: `${height}%` }}
                      className={`w-full max-w-8 cursor-pointer rounded-t-md outline-none transition-all duration-300 ${
                        isOpen ? "bg-[#154E56]" : "bg-[#B7D5D0]"
                      }`}
                    />

                    {isOpen && (
                      <div
                        role="tooltip"
                        style={
                          height <= 50
                            ? { bottom: `calc(${height}% + 10px)` }
                            : undefined
                        }
                        className={`pointer-events-none absolute z-20 w-52 rounded-xl border border-[#DCE8E6] bg-white p-3.5 text-left shadow-xl shadow-[#173052]/10 ring-1 ring-black/5 ${
                          height > 50 ? "top-2" : ""
                        } ${alignClass}`}
                      >
                        <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
                          <p className="text-xs font-bold text-[#173052]">
                            {item.fullMonth || item.month}
                          </p>
                          <span className="rounded-full bg-[#E4F0EF] px-2 py-0.5 text-[10px] font-semibold text-[#154E56]">
                            {sharePct}%
                          </span>
                        </div>

                        <div className="mt-2.5 flex items-baseline justify-between">
                          <span className="text-xs text-slate-500">
                            Submissions
                          </span>
                          <span className="text-base font-bold text-[#173052]">
                            {item.applications.toLocaleString("en-IN")}
                          </span>
                        </div>

                        {(item.approved !== undefined ||
                          item.pending !== undefined ||
                          item.rejected !== undefined) && (
                          <div className="mt-2.5 space-y-1.5 border-t border-slate-100 pt-2 text-[11px]">
                            <div className="flex items-center justify-between text-slate-600">
                              <span className="flex items-center gap-1.5">
                                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                                Approved
                              </span>
                              <span className="font-semibold text-[#173052]">
                                {item.approved ?? 0}
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-slate-600">
                              <span className="flex items-center gap-1.5">
                                <span className="h-2 w-2 rounded-full bg-amber-500" />
                                Pending / Review
                              </span>
                              <span className="font-semibold text-[#173052]">
                                {item.pending ?? 0}
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-slate-600">
                              <span className="flex items-center gap-1.5">
                                <span className="h-2 w-2 rounded-full bg-rose-500" />
                                Not Approved
                              </span>
                              <span className="font-semibold text-[#173052]">
                                {item.rejected ?? 0}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <span
                    className={`text-[10px] font-medium transition-colors sm:text-xs ${
                      isOpen ? "font-semibold text-[#173052]" : "text-slate-400"
                    }`}
                  >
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
