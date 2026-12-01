
import { FileText } from "lucide-react"

const ProgrammeContent = ({ formData, onChange }) => {
  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-light-teal text-teal">
          <FileText size={19} />
        </div>

        <div>
          <h2 className="font-semibold text-navy">
            Programme Content
          </h2>
          <p className="text-sm text-gray-500">
            Add detailed information for the public programme page.
          </p>
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700">
          Full Programme Overview
        </label>
        <textarea
          name="overview"
          value={formData.overview}
          onChange={onChange}
          rows={7}
          placeholder="Describe the programme, its purpose, and how it works..."
          className="mt-2 w-full resize-y rounded-xl border border-gray-200 px-4 py-3 text-sm text-navy outline-none transition placeholder:text-gray-400 focus:border-teal focus:ring-2 focus:ring-teal/10"
        />
        <p className="mt-2 text-xs text-gray-400">
          This content will be displayed on the public programme detail page.
        </p>
      </div>
    </section>
  )
}

export default ProgrammeContent
