
import {
  GraduationCap,
  Tag,
  CalendarDays,
  Hash,
  FileCheck,
} from "lucide-react"

const ApplicationProgrammeInformation = ({ application }) => {
  if (!application) return null

  const fields = [
    {
      label: "Programme Name",
      value: application.programme,
      icon: GraduationCap,
    },
    {
      label: "Programme Category",
      value: application.programmeCategory,
      icon: Tag,
    },
    {
      label: "Application ID",
      value: application.applicationId,
      icon: Hash,
    },
    {
      label: "Application Type",
      value: application.applicationType,
      icon: FileCheck,
    },
    {
      label: "Submission Date",
      value: application.submittedAt
        ? new Date(application.submittedAt).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric",
          })
        : "Not available",
      icon: CalendarDays,
    },
  ]

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-[#173052]">
          Programme Information
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Details about the programme selected by the applicant
        </p>
      </div>

      <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
        {fields.map((field) => {
          const Icon = field.icon

          return (
            <div key={field.label} className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f3f8f7] text-[#154e56]">
                <Icon size={17} />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-medium text-gray-400">
                  {field.label}
                </p>

                <p className="mt-1 break-words text-sm font-medium text-[#173052]">
                  {field.value || "Not provided"}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default ApplicationProgrammeInformation
