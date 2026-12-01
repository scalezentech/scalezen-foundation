
import { useMemo, useState } from "react"

import ApplicationsHeader from "../components/applications/ApplicationsHeader"
import ApplicationStats from "../components/applications/ApplicationStats"
import ApplicationFilters from "../components/applications/ApplicationFilters"
import ApplicationsTable from "../components/applications/ApplicationsTable"

import {
  applicationsData,
  applicationProgrammes,
} from "../data/applicationsData"

const PAGE_SIZE = 10

const ApplicationsPage = () => {
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState("all")
  const [programme, setProgramme] = useState("all")
  const [dateRange, setDateRange] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(PAGE_SIZE)

  const filteredApplications = useMemo(() => {
    const now = new Date()

    return applicationsData.filter((application) => {
      const searchValue = search.trim().toLowerCase()

      const matchesSearch =
        !searchValue ||
        application.applicantName?.toLowerCase().includes(searchValue) ||
        application.email?.toLowerCase().includes(searchValue) ||
        application.applicationId?.toLowerCase().includes(searchValue)

      const matchesStatus =
        status === "all" || application.status === status

      const matchesProgramme =
        programme === "all" || application.programmeSlug === programme

      let matchesDate = true

      if (dateRange !== "all") {
        const submittedDate = new Date(application.submittedAt)

        if (Number.isNaN(submittedDate.getTime())) {
          matchesDate = false
        } else {
          const startOfToday = new Date(
            now.getFullYear(),
            now.getMonth(),
            now.getDate()
          )

          if (dateRange === "today") {
            matchesDate =
              submittedDate >= startOfToday &&
              submittedDate <= now
          }

          if (dateRange === "last-7-days") {
            const startDate = new Date(now)
            startDate.setDate(now.getDate() - 7)
            matchesDate =
              submittedDate >= startDate &&
              submittedDate <= now
          }

          if (dateRange === "last-30-days") {
            const startDate = new Date(now)
            startDate.setDate(now.getDate() - 30)
            matchesDate =
              submittedDate >= startDate &&
              submittedDate <= now
          }

          if (dateRange === "this-month") {
            matchesDate =
              submittedDate.getMonth() === now.getMonth() &&
              submittedDate.getFullYear() === now.getFullYear()
          }
        }
      }

      return (
        matchesSearch &&
        matchesStatus &&
        matchesProgramme &&
        matchesDate
      )
    })
  }, [search, status, programme, dateRange])

  const totalItems = filteredApplications.length
  const totalPages = Math.ceil(totalItems / pageSize)

  const paginatedApplications = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize

    return filteredApplications.slice(
      startIndex,
      startIndex + pageSize
    )
  }, [filteredApplications, currentPage, pageSize])

  const resetFilters = () => {
    setSearch("")
    setStatus("all")
    setProgramme("all")
    setDateRange("all")
    setCurrentPage(1)
  }

  const handlePageChange = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)))
  }

  const handlePageSizeChange = (size) => {
    setPageSize(size)
    setCurrentPage(1)
  }

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-6">
      <ApplicationsHeader />

      <ApplicationStats applications={applicationsData} />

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
        programmes={applicationProgrammes}
        onReset={resetFilters}
      />

      <ApplicationsTable
        applications={paginatedApplications}
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        pageSize={pageSize}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
      />
    </div>
  )
}

export default ApplicationsPage
