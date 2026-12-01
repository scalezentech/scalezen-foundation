
import { FileText } from "lucide-react"

const ProgrammeDescription = ({ programme }) => {
  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-light-teal text-teal">
          <FileText size={19} />
        </div>

        <div>
          <h2 className="font-semibold text-navy">
            Programme Description
          </h2>
          <p className="text-sm text-gray-500">
            Content provided for the public programme page.
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-5">
        <div>
          <h3 className="text-sm font-semibold text-navy">
            Short Description
          </h3>
          <p className="mt-2 whitespace-pre-line text-sm leading-7 text-gray-600">
            {programme.description || "No description has been added."}
          </p>
        </div>

        <div className="border-t border-gray-100 pt-5">
          <h3 className="text-sm font-semibold text-navy">
            Full Programme Overview
          </h3>
          <p className="mt-2 whitespace-pre-line text-sm leading-7 text-gray-600">
            {programme.overview || "No detailed overview has been added."}
          </p>
        </div>
      </div>
    </section>
  )
}

export default ProgrammeDescription
