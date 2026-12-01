
import { CalendarDays, Download } from "lucide-react"

const DashboardHeader = () => {
  const today = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })

  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <p className="mb-2 text-sm font-medium text-[#154E56]">
          Overview
        </p>

        <h1 className="text-2xl font-bold tracking-tight text-[#173052] sm:text-3xl">
          Dashboard
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Here's an overview of your foundation's activities and performance.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex h-10 items-center gap-2 rounded-xl border border-[#E4ECEB] bg-white px-3 text-sm text-slate-600">
          <CalendarDays size={16} className="text-[#154E56]" />
          {today}
        </div>

        <button
          type="button"
          disabled
          title="Report export will be available after backend integration"
          className="flex h-10 cursor-not-allowed items-center gap-2 rounded-xl bg-[#173052] px-4 text-sm font-medium text-white opacity-60"
        >
          <Download size={16} />
          Export Report
        </button>
      </div>
    </div>
  )
}

export default DashboardHeader
