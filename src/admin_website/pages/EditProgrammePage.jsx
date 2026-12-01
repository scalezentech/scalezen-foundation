import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { adminApi } from "../../services/foundationApi"
import { getApiError } from "../../lib/api"
import ProgrammeFormHeader from "../components/programmes/form/ProgrammeFormHeader"
import ProgrammeBasicInformation from "../components/programmes/form/ProgrammeBasicInformation"
import ProgrammeContent from "../components/programmes/form/ProgrammeContent"
import ProgrammePublishingSettings from "../components/programmes/form/ProgrammePublishingSettings"

const generateSlug = (value) => {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

const EditProgrammeForm = ({ programme }) => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const [formData, setFormData] = useState({
    name: programme.name || "",
    slug: programme.slug || "",
    category: programme.category || "",
    description: programme.description || "",
    overview: programme.overview || "",
    status: programme.status || "active",
    visibility: programme.visibility || "draft",
  })

  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")

  const updateMutation = useMutation({
    mutationFn: adminApi.updateProgramme,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "programmes"] })
      queryClient.invalidateQueries({ queryKey: ["admin", "programme", programme.slug] })
      queryClient.invalidateQueries({ queryKey: ["public", "programmes"] })
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] })
      navigate("/admin/programs")
    },
    onError: (err) => {
      setErrorMsg(getApiError(err, "Failed to update programme."))
    },
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setErrorMsg("")

    if (name === "slug") {
      setSlugManuallyEdited(true)
    }

    setFormData((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "name" && !slugManuallyEdited
        ? { slug: generateSlug(value) }
        : {}),
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setErrorMsg("")

    const name = formData.name.trim()
    const slug = generateSlug(formData.slug)

    if (!name || !slug || !formData.category || !formData.description.trim()) {
      setErrorMsg("Please fill in all required programme fields.")
      return
    }

    updateMutation.mutate({
      slug: programme.slug,
      payload: {
        ...formData,
        name,
        slug,
        description: formData.description.trim(),
        overview: formData.overview.trim(),
      },
    })
  }

  return (
    <div className="mx-auto w-full max-w-[1100px] space-y-6">
      <ProgrammeFormHeader isEditing />

      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {errorMsg}
        </div>
      )}

      <form
        id="programme-form"
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        <ProgrammeBasicInformation
          formData={formData}
          onChange={handleChange}
        />

        <ProgrammeContent
          formData={formData}
          onChange={handleChange}
        />

        <ProgrammePublishingSettings
          formData={formData}
          onChange={handleChange}
        />

        <div className="flex flex-col-reverse gap-3 border-t border-gray-200 pt-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => navigate("/admin/programs")}
            className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={updateMutation.isPending}
            className="rounded-xl bg-teal px-6 py-3 text-sm font-semibold text-white transition hover:bg-dark-teal disabled:opacity-60"
          >
            {updateMutation.isPending ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  )
}

const EditProgrammePage = () => {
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
        Loading programme...
      </div>
    )
  }

  if (isError || !data?.programme) {
    return (
      <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center shadow-sm">
        <h2 className="text-lg font-semibold text-navy">
          Programme not found
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          The programme you&apos;re trying to edit does not exist.
        </p>
        <button
          onClick={() => navigate("/admin/programs")}
          className="mt-5 rounded-xl bg-teal px-5 py-3 text-sm font-semibold text-white hover:bg-dark-teal"
        >
          Back to Programmes
        </button>
      </div>
    )
  }

  return <EditProgrammeForm key={data.programme.id} programme={data.programme} />
}

export default EditProgrammePage
