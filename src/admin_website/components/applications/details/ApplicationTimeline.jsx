
import {
  FileText,
  ClipboardCheck,
  CheckCircle2,
  XCircle,
  Clock3,
  CircleDot,
} from "lucide-react"

const eventConfig = {
  submitted: {
    label: "Application Submitted",
    description: "The application was received successfully.",
    icon: FileText,
    color: "bg-blue-50 text-blue-600",
  },
  "under-review": {
    label: "Application Under Review",
    description: "The application was moved to administrative review.",
    icon: ClipboardCheck,
    color: "bg-amber-50 text-amber-600",
  },
  under_review: {
    label: "Application Under Review",
    description: "The application was moved to administrative review.",
    icon: ClipboardCheck,
    color: "bg-amber-50 text-amber-600",
  },
  approved: {
    label: "Application Approved",
    description: "The application was approved.",
    icon: CheckCircle2,
    color: "bg-emerald-50 text-emerald-600",
  },
  rejected: {
    label: "Application Rejected",
    description: "The application was rejected.",
    icon: XCircle,
    color: "bg-rose-50 text-rose-600",
  },
}

const formatDate = (date) => {
  if (!date) return "Date unavailable"

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable"
  }

  return parsedDate.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

const ApplicationTimeline = ({ history = [] }) => {
  const sortedHistory = [...history].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  )

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-[#173052]">
          Application Timeline
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Track the submission and review history of this application
        </p>
      </div>

      {sortedHistory.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-200 px-5 py-10 text-center">
          <Clock3 size={24} className="text-gray-400" />

          <p className="mt-3 text-sm font-medium text-[#173052]">
            No timeline events yet
          </p>

          <p className="mt-1 text-xs text-gray-400">
            Application events will appear here
          </p>
        </div>
      ) : (
        <div className="relative space-y-6">
          {sortedHistory.map((event, index) => {
            const config = eventConfig[event.status] || {
              label: event.title || "Application Updated",
              description: event.description || "Application information was updated.",
              icon: CircleDot,
              color: "bg-gray-100 text-gray-600",
            }

            const Icon = config.icon

            return (
              <div key={event.id || `${event.status}-${event.date}-${index}`} className="relative flex gap-4">
                {index !== sortedHistory.length - 1 && (
                  <div className="absolute left-5 top-11 h-[calc(100%+1.5rem)] w-px bg-gray-200" />
                )}

                <div
                  className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${config.color}`}
                >
                  <Icon size={18} />
                </div>

                <div className="min-w-0 flex-1 pt-0.5">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                    <p className="text-sm font-semibold text-[#173052]">
                      {event.title || config.label}
                    </p>

                    <span className="text-xs text-gray-400">
                      {formatDate(event.date)}
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-gray-500">
                    {event.note || event.description || config.description}
                  </p>

                  {event.performedBy && (
                    <p className="mt-2 text-xs text-gray-400">
                      By {event.performedBy}
                    </p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}

export default ApplicationTimeline
