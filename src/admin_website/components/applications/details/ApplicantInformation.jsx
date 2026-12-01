
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  GraduationCap,
} from "lucide-react"

const ApplicantInformation = ({ application }) => {
  if (!application) return null

  const formatDate = (date) => {
    if (!date) return "Not provided"

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not provided"
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    })
  }

  const fields = [
    {
      label: "Full Name",
      value: application.applicantName,
      icon: UserRound,
    },
    {
      label: "Email Address",
      value: application.email,
      icon: Mail,
    },
    {
      label: "Parent / Guardian Mobile",
      value: application.phone,
      icon: Phone,
    },
    ...(application.studentPhone
      ? [
          {
            label: "Student Mobile",
            value: application.studentPhone,
            icon: Phone,
          },
        ]
      : []),
    {
      label: "Date of Birth",
      value: formatDate(application.dateOfBirth),
      icon: CalendarDays,
    },
    {
      label: "Programme",
      value: application.programme,
      icon: GraduationCap,
    },
    {
      label: "Address",
      value: application.address,
      icon: MapPin,
      fullWidth: true,
    },
  ]

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-[#173052]">
          Applicant Information
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Personal and contact details provided by the applicant
        </p>
      </div>

      <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
        {fields.map((field) => {
          const Icon = field.icon

          return (
            <div
              key={field.label}
              className={field.fullWidth ? "sm:col-span-2" : ""}
            >
              <div className="flex items-start gap-3">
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
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default ApplicantInformation
