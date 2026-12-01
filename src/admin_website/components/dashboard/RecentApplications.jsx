
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import ApplicationStatusBadge from "../applications/ApplicationStatusBadge"

const formatSubmitted = (value) => {
  if (!value) return "—"
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return "—"
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

const RecentApplications = ({ applications = [] }) => {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#E4ECEB] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4ECEB] px-5 py-5 sm:px-6">
        <div>
          <h2 className="text-base font-bold text-[#173052]">
            Recent Applications
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Latest applications received
          </p>
        </div>

        <Link
          to="/admin/applications"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#154E56] transition hover:text-[#0E3B42]"
        >
          View All
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-left">
          <thead>
            <tr className="bg-[#F7FAFA] text-xs font-semibold uppercase tracking-wide text-slate-400">
              <th className="px-6 py-3">Applicant</th>
              <th className="px-6 py-3">Programme</th>
              <th className="px-6 py-3">Submitted</th>
              <th className="px-6 py-3">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#EEF2F1]">
            {applications.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-sm text-slate-400">
                  No applications submitted yet
                </td>
              </tr>
            ) : (
              applications.map((application) => (
                <tr
                  key={application.applicationNumber || application.id}
                  className="transition hover:bg-[#FAFCFB]"
                >
                  <td className="px-6 py-4">
                    <Link
                      to={`/admin/applications/${application.slug}`}
                      className="text-sm font-semibold text-[#173052] hover:text-[#154E56]"
                    >
                      {application.applicant}
                    </Link>

                    <p className="mt-1 text-xs text-slate-400">
                      {application.applicationNumber || application.id}
                    </p>
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {application.programme}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-500">
                    {formatSubmitted(application.submittedAt)}
                  </td>

                  <td className="px-6 py-4">
                    <ApplicationStatusBadge status={application.status} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default RecentApplications
    