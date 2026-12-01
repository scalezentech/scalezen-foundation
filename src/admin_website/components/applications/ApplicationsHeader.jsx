
import { Download, Plus } from "lucide-react"
import { Link } from "react-router-dom"

const ApplicationsHeader = () => {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm font-medium text-[#154E56]">
          Management
        </p>

        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#173052] sm:text-3xl">
          Applications
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
          Review, manage, and track applications submitted through the foundation website.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled
          title="Available after backend integration"
          className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-400"
        >
          <Download size={16} />
          Export
        </button>
      </div>
    </div>
  )
}

export default ApplicationsHeader
