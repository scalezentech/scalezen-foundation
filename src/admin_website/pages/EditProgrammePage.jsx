
import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"

import ProgrammeFormHeader from "../components/programmes/form/ProgrammeFormHeader"
import ProgrammeBasicInformation from "../components/programmes/form/ProgrammeBasicInformation"
import ProgrammeContent from "../components/programmes/form/ProgrammeContent"
import ProgrammePublishingSettings from "../components/programmes/form/ProgrammePublishingSettings"

import { programmesData } from "../data/programmesData"

const generateSlug = (value) => {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

const EditProgrammePage = () => {
  const { programmeSlug } = useParams()
  const navigate = useNavigate()

  const programme = programmesData.find(
    (item) => item.slug === programmeSlug
  )

  const [formData, setFormData] = useState(() => {
    if (!programme) return null

    return {
      name: programme.name || "",
      slug: programme.slug || "",
      category: programme.category || "",
      description: programme.description || "",
      overview: programme.overview || "",
      status: programme.status || "active",
      visibility: programme.visibility || "draft",
    }
  })

  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false)

  if (!programme || !formData) {
    return (
      <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center shadow-sm">
        <h2 className="text-lg font-semibold text-navy">
          Programme not found
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          The programme you're trying to edit does not exist.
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

  const handleChange = (event) => {
    const { name, value } = event.target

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

    const name = formData.name.trim()
    const slug = generateSlug(formData.slug)

    if (!name || !slug || !formData.category || !formData.description.trim()) {
      return
    }

    const slugExists = programmesData.some(
      (item) => item.slug === slug && item.id !== programme.id
    )

    if (slugExists) {
      alert("Another programme already uses this URL slug.")
      return
    }

    const programmeIndex = programmesData.findIndex(
      (item) => item.id === programme.id
    )

    if (programmeIndex === -1) return

    programmesData[programmeIndex] = {
      ...programmesData[programmeIndex],
      ...formData,
      name,
      slug,
      description: formData.description.trim(),
      overview: formData.overview.trim(),
    }

    navigate("/admin/programs")
  }

  return (
    <div className="mx-auto w-full max-w-[1100px] space-y-6">
      <ProgrammeFormHeader isEditing />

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
            className="rounded-xl bg-teal px-6 py-3 text-sm font-semibold text-white transition hover:bg-dark-teal"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  )
}

export default EditProgrammePage
