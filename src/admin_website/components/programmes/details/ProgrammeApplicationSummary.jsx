
import { FileText } from "lucide-react"
import { Link } from "react-router-dom"

const ProgrammeApplicationSummary = ({ programme }) => {
  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-light-teal text-teal">
          <FileText size={19} />
        </div>

        <div>
          <h2 className="font-semibold text-navy">
            Application Summary
          </h2>
          <p className="text-sm text-gray-500">
            Applications associated with this programme.
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 rounded-xl bg-mint p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-gray-500">
            Total Applications
          </p>
          <p className="mt-1 text-3xl font-bold tabular-nums text-navy">
            {programme.applicationCount ?? 0}
          </p>
        </div>

        <Link
          to={`/admin/applications?programme=${encodeURIComponent(programme.name)}`}
          className="inline-flex items-center justify-center rounded-xl border border-teal/20 bg-white px-4 py-2.5 text-sm font-semibold text-teal transition hover:bg-light-teal"
        >
          View Applications
        </Link>
      </div>
    </section>
  )
}

export default ProgrammeApplicationSummary
