
import { Search, SlidersHorizontal, X } from "lucide-react"

const ApplicationFilters = ({
  search,
  onSearchChange,
  status,
  onStatusChange,
  programme,
  onProgrammeChange,
  dateRange,
  onDateRangeChange,
  programmes = [],
  onReset,
}) => {
  const hasActiveFilters =
    search || status !== "all" || programme !== "all" || dateRange !== "all"

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-4 flex items-center gap-2">
        <SlidersHorizontal size={17} className="text-[#154E56]" />

        <h2 className="text-sm font-semibold text-[#173052]">
          Filter Applications
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="relative sm:col-span-2 xl:col-span-1">
          <Search
            size={17}
            className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search applications..."
            className="h-11 w-full rounded-xl border border-gray-200 bg-white pr-3 pl-10 text-sm text-[#173052] outline-none transition placeholder:text-gray-400 focus:border-[#154E56] focus:ring-2 focus:ring-[#154E56]/10"
          />
        </div>

        <select
          value={programme}
          onChange={(e) => onProgrammeChange(e.target.value)}
          className="h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-600 outline-none transition focus:border-[#154E56] focus:ring-2 focus:ring-[#154E56]/10"
        >
          <option value="all">All Programmes</option>

          {programmes.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.name}
            </option>
          ))}
        </select>

        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          className="h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-600 outline-none transition focus:border-[#154E56] focus:ring-2 focus:ring-[#154E56]/10"
        >
          <option value="all">All Statuses</option>
          <option value="submitted">Submitted</option>
          <option value="under-review">Under Review</option>
          <option value="documents-required">Documents Required</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>

        <select
          value={dateRange}
          onChange={(e) => onDateRangeChange(e.target.value)}
          className="h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-600 outline-none transition focus:border-[#154E56] focus:ring-2 focus:ring-[#154E56]/10"
        >
          <option value="all">All Time</option>
          <option value="today">Today</option>
          <option value="last-7-days">Last 7 Days</option>
          <option value="last-30-days">Last 30 Days</option>
          <option value="this-month">This Month</option>
        </select>
      </div>

      {hasActiveFilters && (
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition hover:text-[#154E56]"
          >
            <X size={15} />
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}

export default ApplicationFilters
