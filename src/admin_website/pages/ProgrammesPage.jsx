import { useState } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { adminApi } from "../../services/foundationApi"
import { getApiError } from "../../lib/api"
import ProgrammesHeader from "../components/programmes/ProgrammesHeader"
import ProgrammeStats from "../components/programmes/ProgrammeStats"
import ProgrammeFilters from "../components/programmes/ProgrammeFilters"
import ProgrammesTable from "../components/programmes/ProgrammesTable"
import ProgrammePagination from "../components/programmes/ProgrammePagination"

const PAGE_SIZE = 10

const ProgrammesPage = () => {
  const queryClient = useQueryClient()
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState("all")
  const [visibility, setVisibility] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(PAGE_SIZE)
  const [actionError, setActionError] = useState("")

  const { data, isPending } = useQuery({
    queryKey: [
      "admin",
      "programmes",
      { search, status, visibility, page: currentPage, limit: pageSize },
    ],
    queryFn: () =>
      adminApi.getProgrammes({
        search: search.trim() || undefined,
        status,
        visibility,
        page: currentPage,
        limit: pageSize,
      }),
  })

  const deleteMutation = useMutation({
    mutationFn: adminApi.deleteProgramme,
    onSuccess: () => {
      setActionError("")
      queryClient.invalidateQueries({ queryKey: ["admin", "programmes"] })
      queryClient.invalidateQueries({ queryKey: ["public", "programmes"] })
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] })
    },
    onError: (err) => {
      setActionError(getApiError(err, "Unable to delete programme."))
    },
  })

  const programmes = data?.programmes || []
  const pagination = data?.pagination || {
    page: currentPage,
    limit: pageSize,
    total: programmes.length,
    totalPages: 1,
  }

  const resetFilters = () => {
    setSearch("")
    setStatus("all")
    setVisibility("all")
    setCurrentPage(1)
  }

  const handleDelete = (programme) => {
    setActionError("")
    const confirmed = window.confirm(
      `Are you sure you want to delete "${programme.name}"?`
    )
    if (!confirmed) return
    deleteMutation.mutate(programme.slug)
  }

  const handlePageChange = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, pagination.totalPages)))
  }

  const handlePageSizeChange = (size) => {
    setPageSize(size)
    setCurrentPage(1)
  }

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-6">
      <ProgrammesHeader />

      <ProgrammeStats summary={data?.summary} programmes={programmes} />

      {actionError && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {actionError}
        </div>
      )}

      <ProgrammeFilters
        search={search}
        onSearchChange={(value) => {
          setSearch(value)
          setCurrentPage(1)
        }}
        status={status}
        onStatusChange={(value) => {
          setStatus(value)
          setCurrentPage(1)
        }}
        visibility={visibility}
        onVisibilityChange={(value) => {
          setVisibility(value)
          setCurrentPage(1)
        }}
        onReset={resetFilters}
      />

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        {isPending ? (
          <div className="p-10 text-center text-sm text-gray-400">
            Loading programmes...
          </div>
        ) : (
          <ProgrammesTable
            programmes={programmes}
            onDelete={handleDelete}
          />
        )}

        {pagination.total > 0 && (
          <ProgrammePagination
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            totalItems={pagination.total}
            pageSize={pagination.limit}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
          />
        )}
      </div>
    </div>
  )
}

export default ProgrammesPage
