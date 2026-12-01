
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { recentApplications } from "../../data/dashboardData"

const statusStyles = {
  Submitted: "bg-blue-50 text-blue-700",
  "Under Review": "bg-amber-50 text-amber-700",
  Approved: "bg-emerald-50 text-emerald-700",
  Rejected: "bg-red-50 text-red-700",
  "Documents Required": "bg-orange-50 text-orange-700",
  Waitlisted: "bg-purple-50 text-purple-700",
}

const RecentApplications = () => {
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
            {recentApplications.map((application) => (
              <tr
                key={application.id}
                className="transition hover:bg-[#FAFCFB]"
              >
                <td className="px-6 py-4">
                  <p className="text-sm font-semibold text-[#173052]">
                    {application.applicant}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {application.id}
                  </p>
                </td>

                <td className="px-6 py-4 text-sm text-slate-600">
                  {application.programme}
                </td>

                <td className="px-6 py-4 text-sm text-slate-500">
                  {application.submitted}
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${
                      statusStyles[application.status] ||
                      "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {application.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default RecentApplications
    