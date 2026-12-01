
import { ArrowLeft, Edit } from "lucide-react"
import { Link } from "react-router-dom"
import ProgrammeStatusBadge from "../ProgrammeStatusBadge"

const ProgrammeDetailsHeader = ({ programme }) => {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <Link
          to="/admin/programmes"
          className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition hover:bg-gray-50 hover:text-navy"
        >
          <ArrowLeft size={18} />
        </Link>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-navy">
              {programme.name}
            </h1>
            <ProgrammeStatusBadge value={programme.status} />
            <ProgrammeStatusBadge
              value={programme.visibility}
              type="visibility"
            />
          </div>

          <p className="mt-1 text-sm text-gray-500">
            Programme details and management
          </p>
        </div>
      </div>

      <Link
        to={`/admin/programmes/${programme.slug}/edit`}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal px-5 py-3 text-sm font-semibold text-white transition hover:bg-dark-teal"
      >
        <Edit size={17} />
        Edit Programme
      </Link>
    </div>
  )
}

export default ProgrammeDetailsHeader
