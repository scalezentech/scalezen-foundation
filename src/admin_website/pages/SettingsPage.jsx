import { useState } from "react"
import { Save } from "lucide-react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { adminApi } from "../../services/foundationApi"
import { getApiError } from "../../lib/api"
import SettingsHeader from "../components/settings/SettingsHeader"
import FoundationInformation from "../components/settings/FoundationInformation"
import ContactInformation from "../components/settings/ContactInformation"
import AccountSecurity from "../components/settings/AccountSecurity"

const ContactSettingsForm = ({ initialData }) => {
  const queryClient = useQueryClient()
  const [formData, setFormData] = useState({
    email: initialData?.email || "",
    phone: initialData?.phone || "",
    address: initialData?.address || "",
    website: initialData?.website || "",
  })
  const [message, setMessage] = useState("")

  const updateMutation = useMutation({
    mutationFn: adminApi.updateSettings,
    onSuccess: (data) => {
      setMessage(data?.message || "Contact settings saved successfully.")
      queryClient.invalidateQueries({ queryKey: ["admin", "settings"] })
      queryClient.invalidateQueries({ queryKey: ["public", "settings"] })
    },
    onError: (err) => {
      setMessage(getApiError(err, "Unable to save contact settings."))
    },
  })

  const handleChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    setMessage("")
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setMessage("Please enter a valid email address.")
      return
    }

    updateMutation.mutate(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <ContactInformation formData={formData} onChange={handleChange} />

      <div className="flex flex-col gap-4 border-t border-gray-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
        {message ? (
          <p className="text-sm font-medium text-teal" role="status">
            {message}
          </p>
        ) : (
          <p className="text-sm text-gray-500">
            Update the official contact details of the foundation.
          </p>
        )}

        <button
          type="submit"
          disabled={updateMutation.isPending}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal px-6 py-3 text-sm font-semibold text-white transition hover:bg-dark-teal disabled:opacity-60"
        >
          <Save size={17} />
          {updateMutation.isPending ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </form>
  )
}

const SettingsPage = () => {
  const { data: settings, isPending } = useQuery({
    queryKey: ["admin", "settings"],
    queryFn: adminApi.getSettings,
  })

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7">
      <SettingsHeader />

      <FoundationInformation />

      {isPending ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 text-sm text-gray-400">
          Loading contact settings...
        </div>
      ) : (
        <ContactSettingsForm
          key={settings?.updatedAt || "settings-form"}
          initialData={settings}
        />
      )}

      <AccountSecurity />
    </div>
  )
}

export default SettingsPage
