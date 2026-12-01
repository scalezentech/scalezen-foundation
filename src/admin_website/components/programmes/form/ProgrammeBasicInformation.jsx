
import { Info } from "lucide-react"

const inputClass =
  "mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-navy outline-none transition placeholder:text-gray-400 focus:border-teal focus:ring-2 focus:ring-teal/10"

const ProgrammeBasicInformation = ({ formData, onChange }) => {
  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-light-teal text-teal">
          <Info size={19} />
        </div>

        <div>
          <h2 className="font-semibold text-navy">
            Basic Information
          </h2>
          <p className="text-sm text-gray-500">
            Enter the programme's basic details.
          </p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="text-sm font-medium text-gray-700">
            Programme Name <span className="text-red-500">*</span>
          </label>
          <input
            name="name"
            value={formData.name}
            onChange={onChange}
            placeholder="e.g. Education Support"
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">
            URL Slug <span className="text-red-500">*</span>
          </label>
          <input
            name="slug"
            value={formData.slug}
            onChange={onChange}
            placeholder="education-support"
            className={inputClass}
            required
          />
          <p className="mt-2 text-xs text-gray-400">
            Used in the public programme URL.
          </p>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">
            Category <span className="text-red-500">*</span>
          </label>
          <select
            name="category"
            value={formData.category}
            onChange={onChange}
            className={inputClass}
            required
          >
            <option value="">Select category</option>
            <option value="Education">Education</option>
            <option value="Skill Development">Skill Development</option>
            <option value="Community Development">Community Development</option>
            <option value="Healthcare">Healthcare</option>
            <option value="Women Empowerment">Women Empowerment</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="text-sm font-medium text-gray-700">
            Short Description <span className="text-red-500">*</span>
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={onChange}
            rows={4}
            maxLength={300}
            placeholder="Write a brief introduction to this programme..."
            className={`${inputClass} resize-y`}
            required
          />
          <p className="mt-1 text-right text-xs text-gray-400">
            {formData.description.length}/300 characters
          </p>
        </div>
      </div>
    </section>
  )
}

export default ProgrammeBasicInformation
