
import { Building2, Lock } from "lucide-react"

const foundationDetails = [
  { label: "Foundation Name", value: "ScaleZen Foundation" },
  { label: "Registration Number", value: "Not configured" },
  { label: "Establishment Date", value: "Not configured" },
  { label: "Foundation Description", value: "Not configured" },
]

const FoundationInformation = () => {
  return (
    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <div className="flex flex-col gap-3 border-b border-gray-100 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-light-teal text-teal">
            <Building2 size={20} />
          </div>

          <div>
            <h2 className="font-semibold text-navy">
              Foundation Information
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Official organisation details.
            </p>
          </div>
        </div>

        <span className="inline-flex w-fit items-center gap-2 rounded-lg bg-gray-100 px-3 py-2 text-xs font-medium text-gray-600">
          <Lock size={13} />
          Read only
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2">
        {foundationDetails.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-gray-100 bg-off-white p-4"
          >
            <p className="text-xs font-medium text-gray-500">
              {item.label}
            </p>

            <p className="mt-2 text-sm font-semibold text-navy">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default FoundationInformation
