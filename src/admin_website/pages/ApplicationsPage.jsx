import { useMemo, useState } from "react"
import { useQuery } from "@tanstack/react-query"

import { adminApi } from "../../services/foundationApi"
import ApplicationsHeader from "../components/applications/ApplicationsHeader"
import ApplicationStats from "../components/applications/ApplicationStats"
import ApplicationFilters from "../components/applications/ApplicationFilters"
import ApplicationsTable from "../components/applications/ApplicationsTable"

const PAGE_SIZE = 10

const ApplicationsPage = () => {
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState("all")
  const [programme, setProgramme] = useState("all")
  const [dateRange, setDateRange] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(PAGE_SIZE)

  const { data: progData } = useQuery({
    queryKey: ["admin", "programmes", { limit: 100 }],
    queryFn: () => adminApi.getProgrammes({ limit: 100 }),
  })

  const { data, isPending } = useQuery({
    queryKey: [
      "admin",
      "applications",
      { search, status, programmeSlug: programme, page: currentPage, limit: pageSize },
    ],
    queryFn: () =>
      adminApi.getApplications({
        search: search.trim() || undefined,
        status,
        programmeSlug: programme,
        page: currentPage,
        limit: pageSize,
      }),
  })

  const applications = useMemo(() => {
    const list = data?.applications || []
    if (dateRange === "all") return list

    const now = new Date()
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate())

    return list.filter((application) => {
      const submittedDate = new Date(application.submittedAt)
      if (Number.isNaN(submittedDate.getTime())) return false

      if (dateRange === "today") {
        return submittedDate >= startOfToday && submittedDate <= now
      }
      if (dateRange === "last-7-days") {
        const startDate = new Date(now)
        startDate.setDate(now.getDate() - 7)
        return submittedDate >= startDate && submittedDate <= now
      }
      if (dateRange === "last-30-days") {
        const startDate = new Date(now)
        startDate.setDate(now.getDate() - 30)
        return submittedDate >= startDate && submittedDate <= now
      }
      if (dateRange === "this-month") {
        return (
          submittedDate.getMonth() === now.getMonth() &&
          submittedDate.getFullYear() === now.getFullYear()
        )
      }
      return true
    })
  }, [data?.applications, dateRange])

  const pagination = data?.pagination || {
    page: currentPage,
    limit: pageSize,
    total: applications.length,
    totalPages: 1,
  }

  const resetFilters = () => {
    setSearch("")
    setStatus("all")
    setProgramme("all")
    setDateRange("all")
    setCurrentPage(1)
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
      <ApplicationsHeader />

      <ApplicationStats stats={data?.stats} applications={applications} />

      <ApplicationFilters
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
        programme={programme}
        onProgrammeChange={(value) => {
          setProgramme(value)
          setCurrentPage(1)
        }}
        dateRange={dateRange}
        onDateRangeChange={(value) => {
          setDateRange(value)
          setCurrentPage(1)
        }}
        programmes={progData?.programmes || []}
        onReset={resetFilters}
      />

      {isPending ? (
        <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center text-sm text-gray-400 shadow-sm">
          Loading applications...
        </div>
      ) : (
        <ApplicationsTable
          applications={applications}
          currentPage={pagination.page}
          totalPages={pagination.totalPages}
          totalItems={dateRange === "all" ? pagination.total : applications.length}
          pageSize={pagination.limit}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
        />
      )}
    </div>
  )
}

export default ApplicationsPage
