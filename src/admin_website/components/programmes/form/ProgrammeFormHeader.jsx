
import { ArrowLeft, Save } from "lucide-react"
import { Link } from "react-router-dom"

const ProgrammeFormHeader = ({ onSubmit, isEditing = false }) => {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <Link
          to="/admin/programs"
          className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition hover:bg-gray-50 hover:text-navy"
        >
          <ArrowLeft size={18} />
        </Link>

        <div>
          <h1 className="text-2xl font-bold tracking-tight text-navy">
            {isEditing ? "Edit Programme" : "Add Programme"}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {isEditing
              ? "Update programme information and publishing settings."
              : "Create and configure a new foundation programme."}
          </p>
        </div>
      </div>

      <button
        type="submit"
        form="programme-form"
        onClick={onSubmit}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal px-5 py-3 text-sm font-semibold text-white transition hover:bg-dark-teal"
      >
        <Save size={17} />
        {isEditing ? "Save Changes" : "Create Programme"}
      </button>
    </div>
  )
}

export default ProgrammeFormHeader
