
import { Link } from "react-router-dom"
import {
  Eye,
  Pencil,
  Trash2,
  GraduationCap,
  MoreHorizontal,
} from "lucide-react"

import ProgrammeStatusBadge from "./ProgrammeStatusBadge"

const ProgrammesTable = ({
  programmes = [],
  onDelete,
}) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      <div className="flex flex-col justify-between gap-2 border-b border-gray-100 px-5 py-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-semibold text-[#173052]">
            All Programmes
          </h2>
          <p className="mt-1 text-xs text-gray-400">
            Manage your foundation programmes
          </p>
        </div>

        <span className="text-sm text-gray-500">
          {programmes.length} programmes
        </span>
      </div>

      {programmes.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f3f8f7] text-[#154e56]">
            <GraduationCap size={25} />
          </div>

          <h3 className="mt-4 text-sm font-semibold text-[#173052]">
            No programmes found
          </h3>

          <p className="mt-1 text-sm text-gray-400">
            Try changing your search or filters.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-gray-50/80">
              <tr>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Programme
                </th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Category
                </th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Applications
                </th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Status
                </th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Visibility
                </th>
                <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {programmes.map((programme) => (
                <tr
                  key={programme.slug}
                  className="transition hover:bg-gray-50/70"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e4f0ef] text-[#154e56]">
                        <GraduationCap size={19} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#173052]">
                          {programme.name}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          /{programme.slug}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {programme.category || "—"}
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-[#173052]">
                    {Number(programme.applicationCount || 0).toLocaleString("en-IN")}
                  </td>

                  <td className="px-5 py-4">
                    <ProgrammeStatusBadge value={programme.status} />
                  </td>

                  <td className="px-5 py-4">
                    <ProgrammeStatusBadge
                      value={programme.visibility}
                      type="visibility"
                    />
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        to={`/admin/programs/${programme.slug}`}
                        title="View programme"
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-[#e4f0ef] hover:text-[#154e56]"
                      >
                        <Eye size={17} />
                      </Link>

                      <Link
                        to={`/admin/programs/${programme.slug}/edit`}
                        title="Edit programme"
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Pencil size={16} />
                      </Link>

                      <button
                        type="button"
                        onClick={() => onDelete?.(programme)}
                        title="Delete programme"
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default ProgrammesTable
