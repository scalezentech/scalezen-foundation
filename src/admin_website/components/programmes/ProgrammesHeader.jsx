
import { Link } from "react-router-dom"
import { Plus, GraduationCap } from "lucide-react"

const ProgrammesHeader = () => {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e4f0ef] text-[#154e56]">
            <GraduationCap size={21} />
          </div>

          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-[#173052] sm:text-3xl">
              Programmes
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage foundation programmes and their information
            </p>
          </div>
        </div>
      </div>

      <Link
        to="/admin/programs/new"
        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#154e56] px-5 text-sm font-medium text-white transition hover:bg-[#0e3b42]"
      >
        <Plus size={17} />
        Add Programme
      </Link>
    </div>
  )
}

export default ProgrammesHeader
