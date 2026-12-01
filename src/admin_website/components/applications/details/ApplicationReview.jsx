
import { useState } from "react"
import {
  ClipboardCheck,
  MessageSquareText,
  Save,
} from "lucide-react"

const statusOptions = [
  { value: "submitted", label: "Submitted" },
  { value: "under-review", label: "Under Review" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
]

const ApplicationReview = ({ application, onSave, isSaving = false }) => {
  const [status, setStatus] = useState(application?.status || "submitted")
  const [notes, setNotes] = useState(application?.reviewNotes || "")

  if (!application) return null

  const handleSave = () => {
    onSave?.({
      status,
      reviewNotes: notes.trim(),
    })
  }

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3f8f7] text-[#154e56]">
          <ClipboardCheck size={20} />
        </div>

        <h2 className="mt-4 text-lg font-semibold text-[#173052]">
          Application Review
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Review the application and update its administrative status
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <label
            htmlFor="application-status"
            className="mb-2 block text-sm font-medium text-[#173052]"
          >
            Application Status
          </label>

          <select
            id="application-status"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm text-[#173052] outline-none transition focus:border-[#154e56] focus:ring-2 focus:ring-[#154e56]/10 sm:max-w-md"
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="application-review-notes"
            className="mb-2 flex items-center gap-2 text-sm font-medium text-[#173052]"
          >
            <MessageSquareText size={16} />
            Internal Review Notes
          </label>

          <textarea
            id="application-review-notes"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            rows={5}
            placeholder="Write your observations or review comments..."
            className="w-full resize-y rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#173052] outline-none transition placeholder:text-gray-400 focus:border-[#154e56] focus:ring-2 focus:ring-[#154e56]/10"
          />

          <p className="mt-2 text-xs text-gray-400">
            These notes are for internal administrative use only.
          </p>
        </div>

        <div className="flex justify-end border-t border-gray-100 pt-5">
          <button
            type="button"
            disabled={isSaving}
            onClick={handleSave}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#154e56] px-5 text-sm font-medium text-white transition hover:bg-[#0e3b42] disabled:opacity-60"
          >
            <Save size={16} />
            {isSaving ? "Saving..." : "Save Review"}
          </button>
        </div>
      </div>
    </section>
  )
}

export default ApplicationReview
