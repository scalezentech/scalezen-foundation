
import { useState } from "react"
import { useMutation } from "@tanstack/react-query"
import { KeyRound, Eye, EyeOff, ShieldCheck } from "lucide-react"
import { authApi } from "../../../services/foundationApi"
import { getApiError } from "../../../lib/api"

const AccountSecurity = () => {
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  })

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  })

  const [error, setError] = useState("")
  const [successMsg, setSuccessMsg] = useState("")

  const changeMutation = useMutation({
    mutationFn: authApi.changePassword,
    onSuccess: (data) => {
      setError("")
      setSuccessMsg(data?.message || "Password updated successfully.")
      setPasswords({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      })
    },
    onError: (err) => {
      setSuccessMsg("")
      setError(getApiError(err, "Unable to update password."))
    },
  })

  const handleChange = (e) => {
    const { name, value } = e.target

    setPasswords((prev) => ({
      ...prev,
      [name]: value,
    }))

    setError("")
    setSuccessMsg("")
  }

  const toggleVisibility = (field) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSuccessMsg("")

    if (Object.values(passwords).some((value) => !value.trim())) {
      setError("Please fill in all password fields.")
      return
    }

    if (passwords.newPassword.length < 8) {
      setError("New password must contain at least 8 characters.")
      return
    }

    if (passwords.newPassword !== passwords.confirmPassword) {
      setError("New password and confirmation do not match.")
      return
    }

    if (passwords.currentPassword === passwords.newPassword) {
      setError("New password must be different from the current password.")
      return
    }

    changeMutation.mutate({
      currentPassword: passwords.currentPassword,
      newPassword: passwords.newPassword,
    })
  }

  const fields = [
    {
      name: "currentPassword",
      label: "Current Password",
      visibility: "current",
      placeholder: "Enter current password",
    },
    {
      name: "newPassword",
      label: "New Password",
      visibility: "new",
      placeholder: "Enter new password",
    },
    {
      name: "confirmPassword",
      label: "Confirm New Password",
      visibility: "confirm",
      placeholder: "Re-enter new password",
    },
  ]

  return (
    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <div className="border-b border-gray-100 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-light-teal text-teal">
            <KeyRound size={20} />
          </div>

          <div>
            <h2 className="font-semibold text-navy">Account Security</h2>
            <p className="mt-1 text-sm text-gray-500">
              Update your administrator account password.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 p-6">
        <div className="max-w-xl space-y-5">
          {fields.map((field) => (
            <div key={field.name}>
              <label className="mb-2 block text-sm font-medium text-navy">
                {field.label}
              </label>

              <div className="relative">
                <input
                  type={showPasswords[field.visibility] ? "text" : "password"}
                  name={field.name}
                  value={passwords[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 pr-12 text-sm outline-none transition placeholder:text-gray-400 focus:border-teal focus:ring-2 focus:ring-teal/10"
                />

                <button
                  type="button"
                  onClick={() => toggleVisibility(field.visibility)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-teal"
                  aria-label={
                    showPasswords[field.visibility]
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPasswords[field.visibility] ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-start gap-3 rounded-xl bg-light-teal/60 p-4">
          <ShieldCheck size={19} className="mt-0.5 shrink-0 text-teal" />
          <p className="text-sm leading-6 text-dark-teal">
            Use a strong password with at least 8 characters. Avoid reusing
            passwords from other accounts.
          </p>
        </div>

        {error && (
          <p className="text-sm font-medium text-red-600" role="alert">
            {error}
          </p>
        )}

        {successMsg && (
          <p className="text-sm font-medium text-emerald-700" role="status">
            {successMsg}
          </p>
        )}

        <button
          type="submit"
          disabled={changeMutation.isPending}
          className="rounded-xl bg-teal px-5 py-3 text-sm font-semibold text-white transition hover:bg-dark-teal disabled:opacity-60"
        >
          {changeMutation.isPending ? "Updating..." : "Update Password"}
        </button>
      </form>
    </section>
  )
}

export default AccountSecurity
