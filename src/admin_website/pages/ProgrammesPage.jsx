
import { useMemo, useState } from "react"

import ProgrammesHeader from "../components/programmes/ProgrammesHeader"
import ProgrammeStats from "../components/programmes/ProgrammeStats"
import ProgrammeFilters from "../components/programmes/ProgrammeFilters"
import ProgrammesTable from "../components/programmes/ProgrammesTable"
import ProgrammePagination from "../components/programmes/ProgrammePagination"

import { programmesData } from "../data/programmesData"

const PAGE_SIZE = 10

const ProgrammesPage = () => {
  const [programmes, setProgrammes] = useState(programmesData)
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState("all")
  const [visibility, setVisibility] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(PAGE_SIZE)

  const filteredProgrammes = useMemo(() => {
    const searchValue = search.trim().toLowerCase()

    return programmes.filter((programme) => {
      const matchesSearch =
        !searchValue ||
        programme.name?.toLowerCase().includes(searchValue) ||
        programme.slug?.toLowerCase().includes(searchValue) ||
        programme.category?.toLowerCase().includes(searchValue)

      const matchesStatus =
        status === "all" || programme.status === status

      const matchesVisibility =
        visibility === "all" ||
        programme.visibility === visibility

      return matchesSearch && matchesStatus && matchesVisibility
    })
  }, [programmes, search, status, visibility])

  const totalItems = filteredProgrammes.length
  const totalPages = Math.ceil(totalItems / pageSize)

  const paginatedProgrammes = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize

    return filteredProgrammes.slice(
      startIndex,
      startIndex + pageSize
    )
  }, [filteredProgrammes, currentPage, pageSize])

  const resetFilters = () => {
    setSearch("")
    setStatus("all")
    setVisibility("all")
    setCurrentPage(1)
  }

  const handleDelete = (programme) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${programme.name}"?`
    )

    if (!confirmed) return

    setProgrammes((previous) =>
      previous.filter((item) => item.slug !== programme.slug)
    )

    setCurrentPage((previous) =>
      Math.min(previous, Math.max(1, Math.ceil((totalItems - 1) / pageSize)))
    )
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
      <ProgrammesHeader />

      <ProgrammeStats programmes={programmes} />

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
        <ProgrammesTable
          programmes={paginatedProgrammes}
          onDelete={handleDelete}
        />

        {totalItems > 0 && (
          <ProgrammePagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            pageSize={pageSize}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
          />
        )}
      </div>
    </div>
  )
}

export default ProgrammesPage
