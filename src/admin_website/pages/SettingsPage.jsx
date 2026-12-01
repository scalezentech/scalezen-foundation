
import { useState } from "react"
import { Save } from "lucide-react"

import SettingsHeader from "../components/settings/SettingsHeader"
import FoundationInformation from "../components/settings/FoundationInformation"
import ContactInformation from "../components/settings/ContactInformation"
import AccountSecurity from "../components/settings/AccountSecurity"

const initialContactDetails = {
  email: "",
  phone: "",
  address: "",
  website: "",
}

const SettingsPage = () => {
  const [formData, setFormData] = useState(initialContactDetails)
  const [message, setMessage] = useState("")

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

    setMessage("Contact details will be saved after backend integration.")
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7">
      <SettingsHeader />

      <FoundationInformation />

      <form onSubmit={handleSubmit} className="space-y-6">
        <ContactInformation
          formData={formData}
          onChange={handleChange}
        />

        <div className="flex flex-col gap-4 border-t border-gray-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
          {message ? (
            <p className="text-sm font-medium text-gray-600" role="status">
              {message}
            </p>
          ) : (
            <p className="text-sm text-gray-500">
              Update the official contact details of the foundation.
            </p>
          )}

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal px-6 py-3 text-sm font-semibold text-white transition hover:bg-dark-teal"
          >
            <Save size={17} />
            Save Changes
          </button>
        </div>
      </form>

      <AccountSecurity />
    </div>
  )
}

export default SettingsPage
