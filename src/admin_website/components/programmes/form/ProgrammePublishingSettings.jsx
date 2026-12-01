
import { Settings2 } from "lucide-react"

const ProgrammePublishingSettings = ({ formData, onChange }) => {
  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-light-teal text-teal">
          <Settings2 size={19} />
        </div>

        <div>
          <h2 className="font-semibold text-navy">
            Publishing Settings
          </h2>
          <p className="text-sm text-gray-500">
            Control programme availability and visibility.
          </p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-gray-700">
            Programme Status
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={onChange}
            className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-navy outline-none focus:border-teal focus:ring-2 focus:ring-teal/10"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          <p className="mt-2 text-xs text-gray-400">
            Inactive programmes cannot accept new applications.
          </p>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">
            Visibility
          </label>
          <select
            name="visibility"
            value={formData.visibility}
            onChange={onChange}
            className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-navy outline-none focus:border-teal focus:ring-2 focus:ring-teal/10"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
          <p className="mt-2 text-xs text-gray-400">
            Draft programmes are not visible on the public website.
          </p>
        </div>
      </div>
    </section>
  )
}

export default ProgrammePublishingSettings
