import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useMutation, useQueryClient } from "@tanstack/react-query"

import { adminApi } from "../../services/foundationApi"
import { getApiError } from "../../lib/api"
import ProgrammeFormHeader from "../components/programmes/form/ProgrammeFormHeader"
import ProgrammeBasicInformation from "../components/programmes/form/ProgrammeBasicInformation"
import ProgrammeContent from "../components/programmes/form/ProgrammeContent"
import ProgrammePublishingSettings from "../components/programmes/form/ProgrammePublishingSettings"

const initialFormData = {
  name: "",
  slug: "",
  category: "",
  description: "",
  overview: "",
  status: "active",
  visibility: "draft",
}

const generateSlug = (value) => {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

const AddProgrammePage = () => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const [formData, setFormData] = useState(initialFormData)
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")

  const createMutation = useMutation({
    mutationFn: adminApi.createProgramme,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "programmes"] })
      queryClient.invalidateQueries({ queryKey: ["public", "programmes"] })
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] })
      navigate("/admin/programs")
    },
    onError: (err) => {
      setErrorMsg(getApiError(err, "Failed to create programme."))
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

    createMutation.mutate({
      ...formData,
      name,
      slug,
      description: formData.description.trim(),
      overview: formData.overview.trim(),
    })
  }

  return (
    <div className="mx-auto w-full max-w-[1100px] space-y-6">
      <ProgrammeFormHeader />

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
            disabled={createMutation.isPending}
            className="rounded-xl bg-teal px-6 py-3 text-sm font-semibold text-white transition hover:bg-dark-teal disabled:opacity-60"
          >
            {createMutation.isPending ? "Creating..." : "Create Programme"}
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddProgrammePage
