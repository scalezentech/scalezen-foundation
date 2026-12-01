
import { useState } from "react"
import { useNavigate } from "react-router-dom"

import ProgrammeFormHeader from "../components/programmes/form/ProgrammeFormHeader"
import ProgrammeBasicInformation from "../components/programmes/form/ProgrammeBasicInformation"
import ProgrammeContent from "../components/programmes/form/ProgrammeContent"
import ProgrammePublishingSettings from "../components/programmes/form/ProgrammePublishingSettings"

import { programmesData } from "../data/programmesData"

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

  const [formData, setFormData] = useState(initialFormData)
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target

    if (name === "slug") {
      setSlugManuallyEdited(true)
    }

    setFormData((previous) => ({
      ...previous,
      [name]:
        name === "name" && !slugManuallyEdited
          ? value
          : value,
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
      (programme) => programme.slug === slug
    )

    if (slugExists) {
      alert("A programme with this URL slug already exists.")
      return
    }

    const newProgramme = {
      id: `programme-${Date.now()}`,
      ...formData,
      name,
      slug,
      description: formData.description.trim(),
      overview: formData.overview.trim(),
      applicationCount: 0,
      createdAt: new Date().toISOString(),
    }

    // Temporary frontend-only record.
    programmesData.push(newProgramme)

    navigate("/admin/programs")
  }

  return (
    <div className="mx-auto w-full max-w-[1100px] space-y-6">
      <ProgrammeFormHeader />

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
            Create Programme
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddProgrammePage
