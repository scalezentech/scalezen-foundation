import { useParams, useNavigate } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"

import { adminApi } from "../../services/foundationApi"
import ProgrammeDetailsHeader from "../components/programmes/details/ProgrammeDetailsHeader"
import ProgrammeOverview from "../components/programmes/details/ProgrammeOverview"
import ProgrammeDescription from "../components/programmes/details/ProgrammeDescription"
import ProgrammeApplicationSummary from "../components/programmes/details/ProgrammeApplicationSummary"

const ProgrammeDetailsPage = () => {
  const { programmeSlug } = useParams()
  const navigate = useNavigate()

  const { data, isPending, isError } = useQuery({
    queryKey: ["admin", "programme", programmeSlug],
    queryFn: () => adminApi.getProgramme(programmeSlug),
    enabled: Boolean(programmeSlug),
  })

  if (isPending) {
    return (
      <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center text-sm text-gray-400 shadow-sm">
        Loading programme details...
      </div>
    )
  }

  const programme = data?.programme

  if (isError || !programme) {
    return (
      <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center shadow-sm">
        <h2 className="text-lg font-semibold text-navy">
          Programme not found
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          The requested programme could not be found.
        </p>

        <button
          onClick={() => navigate("/admin/programs")}
          className="mt-5 rounded-xl bg-teal px-5 py-3 text-sm font-semibold text-white transition hover:bg-dark-teal"
        >
          Back to Programmes
        </button>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-[1100px] space-y-6">
      <ProgrammeDetailsHeader programme={programme} />

      <ProgrammeOverview programme={programme} />

      <ProgrammeDescription programme={programme} />

      <ProgrammeApplicationSummary programme={programme} />
    </div>
  )
}

export default ProgrammeDetailsPage
