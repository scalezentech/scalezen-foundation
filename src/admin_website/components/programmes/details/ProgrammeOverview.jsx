
import { CalendarDays, Folder, Hash, Layers3 } from "lucide-react"

const ProgrammeOverview = ({ programme }) => {
  const details = [
    {
      label: "Programme Name",
      value: programme.name,
      icon: Folder,
    },
    {
      label: "Category",
      value: programme.category || "Not specified",
      icon: Layers3,
    },
    {
      label: "URL Slug",
      value: programme.slug,
      icon: Hash,
    },
    {
      label: "Created On",
      value: programme.createdAt
        ? new Date(programme.createdAt).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })
        : "Not available",
      icon: CalendarDays,
    },
  ]

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="font-semibold text-navy">Programme Overview</h2>
      <p className="mt-1 text-sm text-gray-500">
        General information about this programme.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {details.map(({ label, value, icon: Icon }) => (
          <div key={label} className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-light-teal text-teal">
              <Icon size={18} />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                {label}
              </p>
              <p className="mt-1 break-words text-sm font-semibold text-navy">
                {value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ProgrammeOverview
