
import { Search, RotateCcw } from "lucide-react"

const ProgrammeFilters = ({
  search,
  onSearchChange,
  status,
  onStatusChange,
  visibility,
  onVisibilityChange,
  onReset,
}) => {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search programmes..."
            className="h-11 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 text-sm text-[#173052] outline-none transition placeholder:text-gray-400 focus:border-[#154e56] focus:ring-2 focus:ring-[#154e56]/10"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:w-[360px]">
          <select
            value={status}
            onChange={(event) => onStatusChange(event.target.value)}
            className="h-11 rounded-xl border border-gray-200 bg-white px-3 text-sm text-[#173052] outline-none transition focus:border-[#154e56] focus:ring-2 focus:ring-[#154e56]/10"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>

          <select
            value={visibility}
            onChange={(event) => onVisibilityChange(event.target.value)}
            className="h-11 rounded-xl border border-gray-200 bg-white px-3 text-sm text-[#173052] outline-none transition focus:border-[#154e56] focus:ring-2 focus:ring-[#154e56]/10"
          >
            <option value="all">All Visibility</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 text-sm font-medium text-gray-600 transition hover:border-[#154e56] hover:bg-[#f3f8f7] hover:text-[#154e56]"
        >
          <RotateCcw size={15} />
          Reset
        </button>
      </div>
    </div>
  )
}

export default ProgrammeFilters
