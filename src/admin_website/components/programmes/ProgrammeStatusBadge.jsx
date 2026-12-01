
const statusStyles = {
  active: "bg-emerald-50 text-emerald-700",
  inactive: "bg-gray-100 text-gray-600",
}

const visibilityStyles = {
  published: "bg-blue-50 text-blue-700",
  draft: "bg-amber-50 text-amber-700",
}

const ProgrammeStatusBadge = ({ value, type = "status" }) => {
  const styles =
    type === "visibility" ? visibilityStyles : statusStyles

  const label = value
    ? value.charAt(0).toUpperCase() + value.slice(1)
    : "Unknown"

  const className =
    styles[value] || "bg-gray-100 text-gray-600"

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${className}`}
    >
      {label}
    </span>
  )
}

export default ProgrammeStatusBadge
