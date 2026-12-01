
import { ChevronLeft, ChevronRight } from "lucide-react"

const ProgrammePagination = ({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
}) => {
  const startItem =
    totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1

  const endItem = Math.min(currentPage * pageSize, totalItems)

  return (
    <div className="flex flex-col justify-between gap-4 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center">
      <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
        <span>
          Showing{" "}
          <span className="font-medium text-[#173052]">
            {startItem}-{endItem}
          </span>{" "}
          of{" "}
          <span className="font-medium text-[#173052]">
            {totalItems}
          </span>
        </span>

        <select
          value={pageSize}
          onChange={(event) =>
            onPageSizeChange(Number(event.target.value))
          }
          className="h-9 rounded-lg border border-gray-200 bg-white px-2 text-sm text-[#173052] outline-none focus:border-[#154e56]"
        >
          {[10, 20, 50].map((size) => (
            <option key={size} value={size}>
              {size} / page
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-[#f3f8f7] disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Previous page"
        >
          <ChevronLeft size={17} />
        </button>

        <span className="px-2 text-sm text-gray-500">
          Page{" "}
          <span className="font-semibold text-[#173052]">
            {currentPage}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-[#173052]">
            {totalPages}
          </span>
        </span>

        <button
          type="button"
          disabled={currentPage >= totalPages || totalPages === 0}
          onClick={() => onPageChange(currentPage + 1)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-[#f3f8f7] disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Next page"
        >
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  )
}

export default ProgrammePagination
