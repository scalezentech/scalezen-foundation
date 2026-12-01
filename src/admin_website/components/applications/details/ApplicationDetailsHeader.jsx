
import { Link } from "react-router-dom"
import { ArrowLeft, CalendarDays, FileText } from "lucide-react"
import ApplicationStatusBadge from "../ApplicationStatusBadge"

const ApplicationDetailsHeader = ({ application }) => {
  if (!application) return null

  const submittedDate = application.submittedAt
    ? new Date(application.submittedAt).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : "Not available"

  return (
    <div className="space-y-5">
      <Link
        to="/admin/applications"
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#154e56]"
      >
        <ArrowLeft size={16} />
        Back to Applications
      </Link>

      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight text-[#173052] sm:text-3xl">
              {application.applicantName}
            </h1>

            <ApplicationStatusBadge status={application.status} />
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500">
            <span className="inline-flex items-center gap-2">
              <FileText size={15} />
              {application.applicationId}
            </span>

            <span className="inline-flex items-center gap-2">
              <CalendarDays size={15} />
              Submitted on {submittedDate}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ApplicationDetailsHeader
