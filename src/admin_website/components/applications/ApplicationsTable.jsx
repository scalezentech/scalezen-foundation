
import { Link } from "react-router-dom"
import { Eye, FileText } from "lucide-react"
import ApplicationStatusBadge from "./ApplicationStatusBadge"
import ApplicationPagination from "./ApplicationPagination"

const ApplicationsTable = ({
  applications = [],
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
}) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      <div className="flex flex-col gap-1 border-b border-gray-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-[#173052]">
            All Applications
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            View and manage submitted applications.
          </p>
        </div>

        <span className="text-sm text-gray-400">
          {totalItems} records
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left">
          <thead>
            <tr className="border-b border-gray-100 bg-[#F7FAFA]">
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Applicant
              </th>

              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Application ID
              </th>

              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Programme
              </th>

              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Submitted On
              </th>

              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Status
              </th>

              <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {applications.length > 0 ? (
              applications.map((application) => (
                <tr
                  key={application.slug}
                  className="transition hover:bg-gray-50/70"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E4F0EF] text-sm font-semibold text-[#154E56]">
                        {application.applicantName
                          ?.charAt(0)
                          ?.toUpperCase() || "A"}
                      </div>

                      <div>
                        <p className="text-sm font-medium text-[#173052]">
                          {application.applicantName}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          {application.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span className="text-sm font-medium text-[#154E56]">
                      {application.applicationId}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span className="text-sm text-gray-600">
                      {application.programme}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span className="whitespace-nowrap text-sm text-gray-500">
                      {application.submittedAt}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <ApplicationStatusBadge status={application.status} />
                  </td>

                  <td className="px-5 py-4 text-right">
                    <Link
                      to={`/admin/applications/${application.slug}`}
                      title="View application"
                      aria-label={`View ${application.applicantName}'s application`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-[#154E56] hover:bg-[#E4F0EF] hover:text-[#154E56]"
                    >
                      <Eye size={17} />
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-5 py-16 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#E4F0EF] text-[#154E56]">
                    <FileText size={22} />
                  </div>

                  <h3 className="mt-4 text-sm font-semibold text-[#173052]">
                    No applications found
                  </h3>

                  <p className="mt-1 text-sm text-gray-400">
                    Applications will appear here when submitted through the public website.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalItems > 0 && (
        <ApplicationPagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          pageSize={pageSize}
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
        />
      )}
    </div>
  )
}

export default ApplicationsTable
