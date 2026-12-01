
const statusStyles = {
  submitted: "bg-blue-50 text-blue-700 ring-blue-600/10",
  "under-review": "bg-amber-50 text-amber-700 ring-amber-600/10",
  "documents-required": "bg-orange-50 text-orange-700 ring-orange-600/10",
  approved: "bg-emerald-50 text-emerald-700 ring-emerald-600/10",
  rejected: "bg-red-50 text-red-700 ring-red-600/10",
}

const statusLabels = {
  submitted: "Submitted",
  "under-review": "Under Review",
  "documents-required": "Documents Required",
  approved: "Approved",
  rejected: "Rejected",
}

const ApplicationStatusBadge = ({ status }) => {
  const normalizedStatus = status?.toLowerCase().replaceAll("_", "-")

  const styles =
    statusStyles[normalizedStatus] || "bg-gray-100 text-gray-600 ring-gray-500/10"

  const label = statusLabels[normalizedStatus] || status || "Unknown"

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${styles}`}
    >
      {label}
    </span>
  )
}

export default ApplicationStatusBadge
